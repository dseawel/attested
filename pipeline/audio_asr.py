# Speech recognition with word times for one chapter (PocketSphinx, bundled US English model).
# Usage: python3 pipeline/audio_asr.py 001 [chapter.raw] [out.json]
import json, sys
from pocketsphinx import Decoder
ch = sys.argv[1]
d = Decoder(samprate=16000)
data = open(sys.argv[2] if len(sys.argv) > 2 else f'raw/BSB_41_Mrk_{ch}.raw', 'rb').read()
d.start_utt(); d.process_raw(data, full_utt=True); d.end_utt()
json.dump([(s.word, s.start_frame, s.end_frame) for s in d.seg()], open(sys.argv[3] if len(sys.argv) > 3 else f'asr/{ch}.json', 'w'))
