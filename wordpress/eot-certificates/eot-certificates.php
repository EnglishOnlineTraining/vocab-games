<?php
/**
 * Plugin Name: EOT Certificates
 * Description: Certificate records and the public check page for englishonline.training. Put [eot_verify] on a page with the slug "verify".
 * Version: 0.1.0
 * Author: Shaun Trezise / englishonline.training
 * License: GPL-2.0-or-later
 *
 * Rules: CLAUDE.md "Certificates and legal limits" in the vocab-games repo; why: docs/legal/certificates.md.
 * Stores only: ID (post title), name, course, start, end, issue date, status. No payment logic.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const EOT_CERT_FIELDS = array(
	'name'    => 'Learner name',
	'course'  => 'Course',
	'start'   => 'Start (YYYY-MM-DD)',
	'end'     => 'End (YYYY-MM-DD)',
	'issued'  => 'Issued (YYYY-MM-DD)',
	'status'  => 'Status (valid / withdrawn)',
);

add_action( 'init', function () {
	register_post_type( 'eot_certificate', array(
		'label'               => 'Certificates',
		'public'              => false, // Records are reached only through [eot_verify] with an exact ID.
		'show_ui'             => true,
		'show_in_rest'        => false,
		'exclude_from_search' => true,
		'menu_icon'           => 'dashicons-awards',
		'supports'            => array( 'title' ),
		'capability_type'     => 'page', // Editors and admins only.
	) );
	add_shortcode( 'eot_verify', 'eot_cert_verify_shortcode' );
} );

/* ---------- Admin: one box with the fields, plus list columns ---------- */

add_action( 'add_meta_boxes_eot_certificate', function () {
	add_meta_box( 'eot_cert', 'Certificate record (title = certificate ID)', function ( $post ) {
		wp_nonce_field( 'eot_cert_save', 'eot_cert_nonce' );
		foreach ( EOT_CERT_FIELDS as $key => $label ) {
			printf(
				'<p><label>%s<br><input type="text" class="widefat" name="eot_cert[%s]" value="%s"></label></p>',
				esc_html( $label ),
				esc_attr( $key ),
				esc_attr( get_post_meta( $post->ID, '_eot_' . $key, true ) )
			);
		}
	} );
} );

add_action( 'save_post_eot_certificate', function ( $post_id ) {
	if ( ! isset( $_POST['eot_cert_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['eot_cert_nonce'] ), 'eot_cert_save' ) ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) || empty( $_POST['eot_cert'] ) || ! is_array( $_POST['eot_cert'] ) ) {
		return;
	}
	$in = wp_unslash( $_POST['eot_cert'] );
	eot_cert_save_fields( $post_id, $in );
} );

function eot_cert_save_fields( $post_id, $in ) {
	foreach ( array_keys( EOT_CERT_FIELDS ) as $key ) {
		if ( isset( $in[ $key ] ) ) {
			$value = sanitize_text_field( $in[ $key ] );
			if ( 'status' === $key && 'withdrawn' !== $value ) {
				$value = 'valid';
			}
			update_post_meta( $post_id, '_eot_' . $key, $value );
		}
	}
}

add_filter( 'manage_eot_certificate_posts_columns', function ( $cols ) {
	return array( 'cb' => $cols['cb'], 'title' => 'ID', 'eot_name' => 'Name', 'eot_course' => 'Course', 'eot_status' => 'Status', 'date' => $cols['date'] );
} );
add_action( 'manage_eot_certificate_posts_custom_column', function ( $col, $post_id ) {
	$key = substr( $col, 4 );
	echo esc_html( get_post_meta( $post_id, '_eot_' . $key, true ) );
}, 10, 2 );

/* ---------- Public check page ---------- */

function eot_cert_find( $id ) {
	$q = new WP_Query( array(
		'post_type'      => 'eot_certificate',
		'post_status'    => 'publish',
		'title'          => $id,
		'posts_per_page' => 1,
		'no_found_rows'  => true,
	) );
	return $q->posts ? $q->posts[0] : null;
}

function eot_cert_de_date( $iso ) {
	$t = strtotime( $iso );
	return $t ? gmdate( 'd.m.Y', $t ) : esc_html( $iso );
}

function eot_cert_verify_shortcode() {
	// ponytail: no rate limit; IDs carry 40 random bits, so guessing is impractical. Upgrade path:
	// a transient counter per IP if logs ever show scanning.
	$id   = isset( $_GET['id'] ) ? strtoupper( preg_replace( '/[^A-Za-z0-9-]/', '', wp_unslash( $_GET['id'] ) ) ) : '';
	$box  = 'border:2px solid %1$s;border-radius:8px;padding:16px 20px;margin:16px 0;max-width:560px';
	$html = '<form method="get" style="margin:0 0 8px"><label>Certificate ID / Zertifikat-ID<br>'
		. '<input type="text" name="id" value="' . esc_attr( $id ) . '" placeholder="EOT-26-XXXX-XXXX" style="font-family:monospace;min-width:240px"></label> '
		. '<button type="submit">Check / Prüfen</button></form>';

	if ( '' === $id ) {
		return $html;
	}
	$post = eot_cert_find( $id );
	if ( ! $post ) {
		return $html . sprintf( '<div style="' . $box . '"><strong>Not found / Nicht gefunden</strong><p>No certificate has this ID. Check the ID on the certificate. / Kein Zertifikat hat diese ID. Bitte prüfen Sie die ID auf dem Zertifikat.</p></div>', '#b91c1c' );
	}
	$m     = function ( $k ) use ( $post ) {
		return get_post_meta( $post->ID, '_eot_' . $k, true );
	};
	$valid = 'withdrawn' !== $m( 'status' );
	$head  = $valid
		? '<strong style="font-size:1.2em">✔ Valid / Gültig</strong>'
		: '<strong style="font-size:1.2em">✖ Withdrawn / Zurückgezogen</strong><p>This certificate is no longer valid. / Dieses Zertifikat ist nicht mehr gültig.</p>';
	$rows  = array(
		'Name'                    => esc_html( $m( 'name' ) ),
		'Course / Kurs'           => esc_html( $m( 'course' ) ),
		'Dates / Zeitraum'        => eot_cert_de_date( $m( 'start' ) ) . ' – ' . eot_cert_de_date( $m( 'end' ) ),
		'Issued / Ausgestellt am' => eot_cert_de_date( $m( 'issued' ) ),
		'ID'                      => '<code>' . esc_html( $id ) . '</code>',
	);
	$dl = '';
	foreach ( $rows as $k => $v ) {
		$dl .= '<dt style="font-size:.85em;opacity:.75;margin-top:8px">' . esc_html( $k ) . '</dt><dd style="margin:0">' . $v . '</dd>';
	}
	return $html . sprintf( '<div style="' . $box . '">', $valid ? '#15803d' : '#b91c1c' ) . $head . '<dl>' . $dl . '</dl>'
		. '<p style="font-size:.85em">Issued by Shaun Trezise / englishonline.training, Koloniestr., Berlin. A certificate of completion, not a state-recognised qualification and not an official language exam. / Eine Teilnahmebescheinigung, kein staatlich anerkannter Abschluss und keine offizielle Sprachprüfung.</p></div>';
}

// Keep the check page out of search engines.
add_filter( 'wp_robots', function ( $robots ) {
	$post = get_queried_object();
	if ( $post instanceof WP_Post && has_shortcode( $post->post_content, 'eot_verify' ) ) {
		$robots['noindex']  = true;
		$robots['nofollow'] = true;
	}
	return $robots;
} );

/* ---------- WP-CLI: import records.json from scripts/certificates.js, withdraw one ---------- */

if ( defined( 'WP_CLI' ) && WP_CLI ) {
	WP_CLI::add_command( 'eot-cert import', function ( $args ) {
		$rows = json_decode( (string) file_get_contents( $args[0] ), true );
		if ( ! is_array( $rows ) ) {
			WP_CLI::error( 'Not a records.json file.' );
		}
		foreach ( $rows as $r ) {
			if ( empty( $r['id'] ) || ! preg_match( '/^EOT-\d{2}-[A-Z0-9]{4}-[A-Z0-9]{4}$/', $r['id'] ) ) {
				WP_CLI::warning( 'Skipped a row without a valid id.' );
				continue;
			}
			if ( eot_cert_find( $r['id'] ) ) {
				WP_CLI::warning( "{$r['id']} exists, skipped." );
				continue;
			}
			$post_id = wp_insert_post( array( 'post_type' => 'eot_certificate', 'post_status' => 'publish', 'post_title' => $r['id'] ), true );
			if ( is_wp_error( $post_id ) ) {
				WP_CLI::warning( $r['id'] . ': ' . $post_id->get_error_message() );
				continue;
			}
			eot_cert_save_fields( $post_id, $r );
			WP_CLI::log( "Imported {$r['id']}" );
		}
		WP_CLI::success( 'Done.' );
	} );

	WP_CLI::add_command( 'eot-cert withdraw', function ( $args ) {
		$post = eot_cert_find( strtoupper( $args[0] ) );
		if ( ! $post ) {
			WP_CLI::error( 'No certificate with that ID.' );
		}
		update_post_meta( $post->ID, '_eot_status', 'withdrawn' );
		WP_CLI::success( "{$args[0]} withdrawn." );
	} );
}
