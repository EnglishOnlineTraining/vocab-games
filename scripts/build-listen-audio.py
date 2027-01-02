#!/usr/bin/env python3
"""
Make the recordings for the "Listen to the text" button: audio/listen/<page>-N.mp3.

Voice: Kokoro-82M, "Emma" (bf_emma), chosen by Shaun on 2 January 2027. It is an AI voice
with an Apache 2.0 licence. It runs on this computer: no account, no fee, nothing is sent.

Set up once (about 350 MB, outside the repo; ffmpeg must be installed):
    python3 -m venv ~/kokoro && ~/kokoro/bin/pip install kokoro-onnx==0.7.0
    cd ~/kokoro
    B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
    curl -LO $B/kokoro-v1.0.onnx && curl -LO $B/voices-v1.0.bin

Then, from the repo:
    KOKORO=~/kokoro ~/kokoro/bin/python scripts/build-listen-audio.py            new and changed texts only
    ... scripts/build-listen-audio.py 9c-plastic-pollution-1                     this text only
    ... scripts/build-listen-audio.py --say                                      print what the voice gets, make nothing

Listen to a new recording before you publish it: names and numbers can go wrong.
Put a fix in SAY below, never in the page. Then name the text to make it again.
"""
import json, os, re, subprocess, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'audio', 'listen')
LIST = os.path.join(ROOT, 'data', 'listen-audio.json')
VOICE, SPEED = 'bf_emma', 0.85          # about 150 words a minute

ONES = ('one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen '
        'eighteen nineteen').split()
TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
DAYS = ('first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth '
        'sixteenth seventeenth eighteenth nineteenth twentieth').split()
MONTH = '(January|February|March|April|May|June|July|August|September|October|November|December)'


def two(n):
    return ONES[n - 1] if n < 20 else TENS[n // 10 - 2] + ('-' + ONES[n % 10 - 1] if n % 10 else '')


def year(m):
    """1948 -> nineteen forty-eight. Without this the voice says "nineteen hundred and forty-eight"."""
    a, b = int(m[1]), int(m[2])
    if a == 20 and b < 10:
        return m[0]                                   # 2003: "two thousand and three" is right
    words = two(a) + (' hundred' if not b else ' oh ' + ONES[b - 1] if b < 10 else ' ' + two(b))
    return (words[:-1] + 'ies' if words.endswith('y') else words + 's') if m[3] else words


def day(m):
    n = int(m[1])
    name = DAYS[n - 1] if n <= 20 else 'thirtieth' if n == 30 else two(n // 10 * 10) + '-' + DAYS[n % 10 - 1]
    return 'the ' + name + ' of ' + m[2]


# What the page shows -> what the voice must say.
SAY = [
    (r'[🦊🦔•]\s*', ''), (r'[“”"]', ''), (r'…', '. '), (r' ?· ?', '. '),
    (r'(\d)\s*[–-]\s*(\d)', r'\1 to \2'), (r'June–August', 'June to August'),
    (r'\s*[—–]\s*', ', '), (r', ?,', ','),
    (r'([€£$])([\d.,]*\d)( (?:million|billion|trillion))?', lambda m: m[2] + (m[3] or '') + {'€': ' euros', '£': ' pounds', '$': ' dollars'}[m[1]]),
    (r'(\d)\s?%', r'\1 per cent'),
    (r'\b(1[3-9]):00\b', r'\1 hundred'), (r'\b0?(\d{1,2}):00\b', r"\1 o'clock"), (r'\bCET\b', 'Central European Time'),
    (r'\b09:(\d\d)', r'nine \1'), (r'\b(\d{1,2}):0(\d)\b', r'\1 oh \2'), (r'\b(\d{1,2}):(\d\d)\b', r'\1 \2'),
    (r'\b([ap])\.m\.(?= [A-Z])', lambda m: m[1].upper() + ' M.'), (r'\ba\.m\.', 'A M'), (r'\bp\.m\.', 'P M'), (r'\bp\.m\b', 'P M'),
    (r'\be\.g\. ', 'for example, '), (r'& Co\.', 'and Company'), (r'B&B', 'B and B'), (r' & ', ' and '),
    (r'F\.C\.', 'F C'), (r'N\.W\.A', 'N W A'), (r'L\.A\.(?= [A-Z]|$)', 'L A.'), (r'L\.A\.', 'L A'), (r'2Pac', 'Two Pack'),
    (r'Alexander III', 'Alexander the third'), (r'Edward II\b', 'Edward the second'), (r'John XXII', 'John the twenty-second'),
    (r'’ XI\b|' + r"' XI\b", '’ eleven'), (r'\bGW\b', 'gigawatts'), (r'\bGB\b', 'gigabytes'), (r'two 2 TB SSDs', 'two 2-terabyte SSDs'),
    (r'Mbit/s', 'megabits per second'), (r'\bdB\b', 'decibels'), (r'-km\b', ' kilometre'), (r'24x', '24 times'),
    (r'#4821', 'number 4 8 2 1'), (r'\b2\.14\b', '2 point 14'), (r'\bNov\b', 'November'), (r'\bDec\b', 'December'),
    (r'\b([3-9])0s\b', lambda m: TENS[int(m[1]) - 2][:-1] + 'ies'),
    (r'\b(\d{1,2})(?:st|nd|rd|th)? ' + MONTH + r'\b', day), (r'\b2000s\b', 'two thousands'), (r'(?<![\d,.])(1[0-9]|20)(\d\d)(s?)\b(?![,.]\d)', year),
    (r'time/place', 'time or place'), (r'\+ past participle', 'plus past participle'), (r'\+ -ing', 'plus ing'), (r'path\(s\)', 'path'),
    (r'\bCORE\b', 'Core'), (r'\bCRAAP\b', 'Crap'), (r'\b(JORDAN|AISHA)\b', lambda m: m[1].title()), (r'\bJr\b', 'Junior'),
    # Words with two sounds: the voice often picks the wrong one.
    (r'\blives in\b', 'livz in'), (r'\blive\b', 'liv'), (r'(?<!single-)(?<!the )(?<!its )(?<!land )\buse\b', 'yooz'),
    (r'that close at', 'that cloze at'), (r'clothes and read every', 'clothes and red every'),
    (r'Scientists estimate', 'Scientists estimayt'), (r'\bEstimate the', 'Estimayt the'),
]

# Words that no spelling gets right: their sounds (IPA).
SOUNDS = {
    'estimayt': 'ˈɛstɪmeɪt', 'Estimayt': 'ˈɛstɪmeɪt', 'Project': 'pɹˈɒdʒɛkt', 'apartheid': 'ɐpˈɑːtheɪt', 'Apartheid': 'ɐpˈɑːtheɪt',
    'whānau': 'fˈɑːnaʊ', 'Aotearoa': 'ˌaʊteɪəɹˈəʊə', 'Te Reo': 'teɪ ɹˈeɪəʊ', 'Te reo': 'teɪ ɹˈeɪəʊ', 'te reo': 'teɪ ɹˈeɪəʊ',
    'aroha': 'ˈɑːɹɔːhə', 'Aoraki': 'aʊɹˈaki', 'Waitangi': 'wˈaɪtaŋi', 'bodhrán': 'bˈɔːɹɔːn', 'Gaeltacht': 'ɡˈeɪltəxt', 'Gaeilge': 'ɡˈeɪlɡə',
    'Inuit': 'ˈɪnjuɪt', 'Krüger': 'kɹˈuːɡə', 'Oaxaca': 'wəhˈɑːkə', 'Moshe': 'mˈɒʃə', 'Khalil': 'kəlˈiːl', 'Kaepernick': 'kˈapənɪk',
    'Aisha': 'aɪˈiːʃə', 'Arbroath': 'ɑːbɹˈəʊθ', 'Missoula': 'mɪzˈuːlə', 'Infosys': 'ˈɪnfəsɪs', 'Johannesburg': 'dʒəʊhˈanɪsbɜːɡ',
    'Priya': 'pɹˈiːjə', 'Affric': 'ˈafɹɪk', 'Mont Blanc': 'mˌɒn blˈɒŋk', 'Salk': 'sˈɔːlk', 'Levi': 'lˈiːvaɪ', 'laissez-faire': 'lˌɛseɪfˈeə',
    'Buenos días': 'bwˌɛnɒs dˈiːəs', 'Freiwilliges Soziales Jahr': 'fɹˈaɪvɪlɪɡəs zɒtsjˈɑːləs jˈɑː',
    'SSDs': 'ˌɛsˌɛsdˈiːz', 'CDs': 'sˌiːdˈiːz', 'DJs': 'dˈiːdʒeɪz', 'MCs': 'ˌɛmsˈiːz', 'EV': 'ˌiːvˈiː', 'EVs': 'ˌiːvˈiːz', 'IoT': 'ˌaɪəʊtˈiː',
    'PE': 'pˌiːˈiː', 'MSYP': 'ˌɛmˌɛswˌaɪpˈiː', 'MSYPs': 'ˌɛmˌɛswˌaɪpˈiːz', 'SYP': 'ˌɛswˌaɪpˈiː', 'KABC': 'kˌeɪˌeɪbˌiːsˈiː',
    # A letter A on its own is read like the word "a".
    'N W A': 'ˌɛndˌʌbəljuːˈeɪ', 'A M': 'ˌeɪˈɛm', 'L A': 'ˌɛlˈeɪ', 'Option A': 'ˈɒpʃən ˈeɪ',
    'RAM': 'ɹˈam', 'LAN': 'lˈan', 'CAL': 'kˈal', 'UNESCO': 'juːnˈɛskəʊ', 'rewilding': 'ɹiːwˈaɪldɪŋ', 'Rewilding': 'ɹiːwˈaɪldɪŋ',
    'ESD': 'ˌiːˌɛsdˈiː', 'IEA': 'ˌaɪˌiːˈeɪ', 'AD': 'ˌeɪdˈiː', 'CE': 'sˌiːˈiː',
}
WORD = re.compile(r'(?<!\w)(' + '|'.join(sorted(SOUNDS, key=len, reverse=True)) + r')(?!\w)')


def sounds(tokenizer, sentence):
    """The sentence in IPA, with the words in SOUNDS put in by hand."""
    out = ''
    for i, bit in enumerate(WORD.split(sentence)):
        ipa = SOUNDS[bit] if i % 2 else (tokenizer.phonemize(bit, 'en-gb').strip() if re.search(r'\w', bit) else bit.strip())
        out += ('' if not out or re.match(r"[.,;:!?)’']|s\b", bit) else ' ') + ipa
    return out


def spoken(par):
    for a, b in SAY:
        par = re.sub(a, b, par)
    par = re.sub(r'([.!?:]),', r'\1', par)
    par = re.sub(r'\s+([.,])', r'\1', re.sub(r'[ \t]+', ' ', par))
    lines = re.sub(r"([.!?][’')]?) ", r'\1\n', par).split('\n')
    return [s.strip() for s in lines if re.search(r'\w', s)]


def main():
    only = [a for a in sys.argv[1:] if not a.startswith('--')]
    texts = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'scripts', 'listen-texts.js'), '--json']))
    if '--say' in sys.argv:
        for t in texts:
            if not only or t['id'] in only:
                print('##', t['id'], *[s for p in t['paras'] for s in spoken(p)], sep='\n')
        return
    done = json.load(open(LIST)) if os.path.exists(LIST) else {}
    todo = [t for t in texts if (t['id'] in only if only else
            done.get(t['id']) != t['hash'] or not os.path.exists(os.path.join(OUT, t['id'] + '.mp3')))]
    if todo:
        import numpy as np
        from kokoro_onnx import Kokoro
        home = os.path.expanduser(os.environ.get('KOKORO', '~/kokoro'))
        voice = Kokoro(os.path.join(home, 'kokoro-v1.0.onnx'), os.path.join(home, 'voices-v1.0.bin'))
        os.makedirs(OUT, exist_ok=True)
    for t in todo:
        sound = []
        for p in t['paras']:
            lines = spoken(p)
            for i, s in enumerate(lines):
                wave, rate = voice.create(sounds(voice.tokenizer, s), voice=VOICE, speed=SPEED, is_phonemes=True)
                sound += [wave, np.zeros(int(rate * (.7 if i == len(lines) - 1 else .3)), np.float32)]
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(rate), '-ac', '1', '-i', '-',
                        '-af', 'loudnorm=I=-18:TP=-1.5', '-ar', '24000', '-b:a', '48k',
                        '-metadata', 'comment=AI voice: Kokoro-82M, ' + VOICE, os.path.join(OUT, t['id'] + '.mp3')],
                       input=np.concatenate(sound).astype(np.float32).tobytes(), check=True)
        print(t['id'], flush=True)
        # Written after each text, so a stopped run can go on.
        done = json.load(open(LIST)) if os.path.exists(LIST) else {}
        done[t['id']] = t['hash']
        save(done)
    ids = {t['id'] for t in texts}
    save({k: v for k, v in (json.load(open(LIST)) if os.path.exists(LIST) else {}).items() if k in ids})


def save(d):
    with open(LIST, 'w') as f:
        json.dump(dict(sorted(d.items())), f, indent=1)
        f.write('\n')


if __name__ == '__main__':
    main()
