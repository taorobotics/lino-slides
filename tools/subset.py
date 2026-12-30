"""Optional UI font refresh. Supply the Noto Sans SC, JP and TC variable TTFs."""
from pathlib import Path
import sys
from fontTools import subset
from fontTools.ttLib import TTFont
base=Path(__file__).resolve().parents[1]
data=''.join(f.read_text('utf8') for f in list((base/'src').glob('*.js')) + list((base/'skills/lino-slides/examples').glob('*.md')))
for code in ['SC','TC','JP']:
    src=Path(sys.argv[1])/('NotoSans'+code+'.ttf')
    with TTFont(src,recalcTimestamp=False) as font:
        points={ord(c) for c in data if ord(c)>255}
        cut=subset.Subsetter()
        cut.populate(unicodes=points)
        cut.subset(font)
        font.flavor='woff2'
        font.save(base/'public/fonts'/('noto-'+code.lower()+'.woff2'))
