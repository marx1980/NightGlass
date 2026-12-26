import json,os,re,sys
# usage: python3 tools/mkskies.py <Stellarium's stellarium-skycultures> <stars.14.json from d3-celestial>   (run from the repo root)
# Writes data/skies.json, the constellations of other peoples:
#   peoples: [id, name in Display, adjective, constellations]. A constellation is [key, English name, own name, how to say it, 1 for a lunar mansion, fact, lines]
#   lines: from star to star by Hipparcos number, "1 2 3,4 5" for two lines; a number alone is a single star, one below 0 a place without a star
#   more: [right ascension, declination, magnitude] of the stars that data/stars.js doesn't have
# Lines and names come from Stellarium's sets where their licence is CC BY-SA. Navajo and Māori are put together here from other sources (see README.md).
# The facts are written for the app. A favourite is stored under its key, so keys stay as they are.
src,cat=sys.argv[1:3]
stars={f['id']:[round(f['geometry']['coordinates'][0]%360,3),round(f['geometry']['coordinates'][1],3),float(f['properties']['mag'])] for f in json.load(open(cat))['features']}
kept={r[0] for r in json.load(open('data/sinfo.json')) if r and r[0]}

def table(text): # key | English name | own name | fact | lines, or none to keep those of Stellarium's constellation with that key
    out=[]
    for l in text.strip().split('\n'):
        c=[x.strip() for x in l.split('|')]; out.append(c+['']*(5-len(c)))
    return out
def stellarium(folder):
    o={}
    for c in json.load(open(os.path.join(src,folder,'index.json')))['constellations']:
        n=c['common_name']; o[c['id'].split()[-1]]=[n.get('english',''),n.get('native',''),n.get('pronounce',''),c.get('lines',[])]
    return o
def lines(l): # Stellarium writes a single star as a line from it to itself
    out=[]
    for x in l:
        y=[h for k,h in enumerate(x) if k==0 or h!=x[k-1]]; out.append(' '.join(map(str,y)))
    return ','.join(out)
def people(folder,text,mansions=False):
    s=stellarium(folder) if folder else {}; out=[]
    for key,en,own,fact,ln in table(text):
        out.append([key,en,own,'',int(mansions),fact,ln or lines(s[key][3])])
    return out

NORSE='''
001|Aurvandil's Toe|Aurvandilstá|It froze off, and Thor threw it into the sky. Which stars it is, nobody knows for sure: the Northern Crown is one guess.
002|The Wolf's Mouth|Ulfs keptr|The Hyades. Perhaps one of the two wolves that chase the Sun and the Moon.
003|The Fishermen|Fiskikarlar|Orion's Belt. In Sweden it was Frigg's distaff, for spinning wool.
004|The Woman's Cart|Kvennavagn|The Little Dipper, with the Guiding Star at the end.
005|The Man's Cart|Karlvagn|The Big Dipper. In Sweden it still goes by this name.
006|The Battlefield of the Gods|Ásar bardagi|Auriga. Perhaps it is Ragnarök, the last battle of the gods.
guide|The Guiding Star|Leiðarstjarna|The North Star, which shows the way at sea.|11767
day|The Day Star|Dagstjarna|Arcturus, which told that day was near.|69673
south|The South Star|Suðrstjarna|Vega, high in the south on summer nights.|91262
'''
SAMI='''
001|The Elk|Sarvvis|An elk or a reindeer bull, made of Cassiopeia, Perseus and Auriga. Hunters chase it across the sky all night.
002|Fávdna's Bow|Fávdnadávgi|The Big Dipper. Fávdna aims at the Elk. If he hits the North Star instead, the world ends.
003|Gállá's Sons|Gállábártnit|Orion's Belt: three brothers who hunt the Elk on skis.
004|The Sky Support|Boahjenásti|The North Star, which holds up the sky.
005|Fávdna|Fávdna|Arcturus, the hunter with the bow.
006|The Runner||Vega, one of the hunters of the Elk.
008|The Pack of Dogs|Rougot|The Pleiades. They help to chase the Elk.|17847 17702 17608 17499 17531 17573 17702
galla|Gállá|Boares Gállá|Sirius, the father of the three brothers. Some take him to be Procyon.|32349
010|The Ski Runners|Čuoiggaheaddjit|Castor and Pollux, two hunters on skis.|36850 37826
'''
HAWAIIAN='''
KOM|Canoe Bailer of Makaliʻi|Ke Kā o Makaliʻi|One of the four star lines of the navigators, for November to April. It scoops up the Cat's Cradle and the Little Eyes.
KHK|The Cat's Cradle|Ka Hei-hei o nā Keiki|Orion, as a figure that children make with a string.
MAK|The Little Eyes|Makaliʻi|The Pleiades, which mark the first month of the year.|17847 17702 17608 17499 17531 17573 17702
MEE|Voice of Joy|Meʻe|
NAH|The Seven|Nā Hiku|The Big Dipper. The two stars at its front point to Hōkūpaʻa, the North Star.
IWI|The Backbone|Ka Iwikuamoʻo|A star line for April to July, from the North Star to the Southern Cross. It is the spine of a lizard, and a family line too.
MAN|Māui's Fishhook|Ka Makau Nui o Māui|With this hook Māui pulled the islands out of the sea. Its star line, for May to October, is the Chief's Fishline.
NAV|Navigators' Triangle|Huinakolu|Its corners stand for those of Polynesia: Hawaiʻi, Aotearoa and Rapa Nui.
LUP|Kite of Kawelo|Ka Lupe o Kawelo|A star line for September to February. The corners of the kite are named after four great chiefs.
IWA|Chief Frigate Bird|ʻIwa Keliʻi|Cassiopeia, as the seabird that leads sailors to land.
HAN|Cared for by the Moon|Hānaiakamalama|The Southern Cross, which points to the south.
NAK|The Pointers|Nā Kuhikuhi|They point to the Southern Cross.
joy|Star of Gladness|Hōkūleʻa|Arcturus. It passes straight over Hawaiʻi, so sailors know by it that they are nearly home.|69673
'''
BOORONG='''
Wjl|The Tortoise|Wanjel|Pollux. He and the Cuckoo hunt the Red Kangaroo.
Yur|The Fan-tailed Cuckoo|Yurree|Castor. He and the Tortoise hunt the Red Kangaroo.
Pur|The Red Kangaroo|Purra|Capella, hunted by the Tortoise and the Cuckoo.
Kul|Two Young Men|Kulkunbulla|The belt and sword of Orion, as two men dancing.
Lnk|The Young Women|Larnankurrk|The Pleiades. They play music for the dancers.
Gel|The Pink Cockatoo|Gellarlec|Aldebaran, an old man who sings and beats time for the dancers.
Bun|The Possum|Bunya|The Southern Cross. He fled from the Emu up a tree and hid there for so long that he turned into a possum.
emu|The Emu|Tchingal|Not made of stars but of dark clouds in the Milky Way. The Coalsack beside the Southern Cross is its head.|-1 -2 -3 -4 -5 -6 -7,-5 -8 -7,-6 -9,-7 -10
Bbg|The Two Brothers|Berm-berm-gle|The two Pointers. They speared the Emu.
Djt|The Red-rumped Parrot|Djuit|Antares, a son of the Meat Ant, with a wife on either side.
Krk|The Falcons|Karik Karik|A male and a female.
War|The Crow|War|Canopus, who first brought fire down from the sky.
Cwr|The Crow's Wife|Collowgulloric War|In the 1840s the star Eta Carinae flared up here, and the Boorong kept it in their stories.
Wpl|The Wedge-tailed Eagle|Warepil|Sirius, a chief of the ancestors who made the land.
Cwp|The Eagle's Wife|Collowgulloric Warepil|Rigel.
Mar|The Meat Ant|Marpeankurrk|Arcturus. She taught her people to find the larvae of the wood ant to eat.
Nln|The Mallee Fowl|Neilloan|Vega. When it leaves the evening sky in spring, the mallee fowl begin to lay their eggs.
Tot|Totyarguil|Totyarguil|Altair, an ancestor with a wife on either side. He was killed while bathing.
Col|The Uncle|Collenbitchick|He brought back the body of his nephew Totyarguil.
Won|The Boomerang|Won|Thrown by Totyarguil. It is the Southern Crown.
Otc|The Great Fish|Otchocut|The Dolphin.
Ydk|The Owlet-nightjar|Yerredetkurrk|Achernar.
Unu|The Jacky Lizard|Unurgunite|
Ktc|The Brolga|Kourt-chin|A crane. The Large Magellanic Cloud is the male, the Small one the female.
'''
TUKANO='''
001|The Pit Viper|Aña|The year begins when this snake sets at dusk.
002|The Armadillo|Pamõ|
003|The Shrimp|Dahsiaw|
004|The Pike Cichlid|Mhua|A river fish.
005|The Jaguar|Yai|One of the largest, along Cepheus, Cassiopeia and Perseus.
006|The Group of Stars|Nhorkoatero|The Pleiades, which announce the rains.
007|The Fish Grill|Waikhasa|The Hyades, as a rack for cooking fish.
008|The Adze Handle|Sioyahpu|Part of Orion, as a tool for carving wood.
009|The Egret|Yhé|
010|The Tortoise|Yurara|The Southern Cross. Some see an otter.
011|The Snake|Sipé Phairó|The Big Dipper. When it sets at dusk, the story says, it swallows almost all the fish in the river.
'''
BLACKFOOT='''
001|The Seven Brothers||The Big Dipper. They fled into the sky from a bear. The small star in the handle is their sister.
002|Ashes-Chief and Stuck-Behind||Castor and Pollux, twins.
003|The Spider Man's Fingers||They spin the thread on which Feather Woman came down from the sky.
004|The Lodge of the Spider Man||The Northern Crown, as the ring of stones that holds down his tipi.
lost|The Lost Children||The Pleiades, six poor children. Their story tells why they are gone from the evening sky in summer.|17847 17702 17608 17499 17531 17573 17702
still|The Star That Stands Still||The North Star. All the others walk around it.|11767
'''
# from two teaching guides that Navajo elders took part in (see README.md). The stories themselves are told only in winter, so there are none here
NAVAJO='''
male|Male Revolving One|Náhookǫs Biʼkąʼ|The Big Dipper: a warrior who looks after his family.|67301 65378 62956 59774 54061 53910 58001 59774
female|Female Revolving One|Náhookǫs Biʼáád|Cassiopeia: a mother who keeps the home together.|8886 6686 4427 3179 746
fire|Central Fire|Náhookǫs Bikǫʼ|The North Star: the fire in the middle of the home, which the two Revolving Ones circle.|11767
sparkles|Pinlike Sparkles|Dilyéhé|The Pleiades, the calendar for planting. They are out of sight from early May to the end of June.|17847 17702 17608 17499 17531 17573 17702
slender|First Slender One|Átsé Etsʼózí|Orion: a young warrior. He and the First Big One are never in the sky together.|27989 26727 27366 24436 25930 25336 27989,26727 26311 25930
big|First Big One|Átsé Etsoh|The upper part of the Scorpion: an old man with a cane and a basket of seeds.|78820 78401 78265,78401 80112 80763 81266
rabbit|Rabbit Tracks|Gah Haatʼeʼii|The tail of the Scorpion. It tells when the deer may be hunted.|82396 82514 82671 84143 86228 87073 86670 85927 85696
stance|Man with a Firm Stance|Hastiin Sikʼaíʼií|The four bright stars of the Crow and many faint ones around them. He marks the change of the seasons.|59316 59803 60965 61359 59316
doubtful|Doubtful Stars|Sǫʼ Ahótsʼiʼí|The Hyades, with Aldebaran as the star that lights them.|21421 20894 20205 20455 20889
coyote|Coyote's Star|Maʼii Bizǫʼ|Canopus, low in the south.|30438
'''
MAORI='''
punga|The Anchor|Te Punga|The Southern Cross, as the anchor of a great canoe in the sky.|61084 60718,62434 59747
taura|The Anchor Rope|Te Taura|The two Pointers, between the Anchor and the canoe.|68702 71683
waka|Canoe of Tamarēreti|Te Waka o Tamarēreti|The tail of the Scorpion. Some see a far longer canoe with its prow here and its stern at Orion's Belt.|82396 82514 82671 84143 86228 87073 86670 85927 85696
tainui|Sail of Tainui|Te Rā o Tainui|A canoe under sail: Orion's Belt is the keel, the Hyades are the sail and the Pleiades the bow.|21421 20894 20205 20455 20889 21421,20205 25930,17499 20205,26727 26311 25930
matariki|Matariki|Matariki|The Pleiades. When they return to the morning sky in midwinter, the new year begins.|17851 17847 17702 17608 17499 17489 17531 17579 17573 17702
tautoru|Three in a Row|Tautoru|Orion's Belt.|26727 26311 25930
kokota|Te Kokotā|Te Kokotā|The Hyades, with Taumata-kuku, the star Aldebaran.|21421 20894 20205 20455 20889
puanga|Puanga|Puanga|Rigel. For some tribes its return to the morning sky begins the new year, not that of Matariki.|24436
takurua|Takurua|Takurua|Sirius. Its name is also the word for winter.|32349
rehua|Rehua|Rehua|Antares. Its rising marks December, the start of summer.|80763
atutahi|Atutahi|Atutahi|Canopus, which stands apart from the Milky Way.|30438
whanui|Whānui|Whānui|Vega. When it appears in the east as autumn nears, it is time to harvest the kūmara, the sweet potato.|91262
'''
INDIAN='''
N01|The Horsemen|Aśvinī|Its sign is a horse's head. It belongs to the Ashvins, twin physicians of the gods.
N02|The Bearer|Bharaṇī|It belongs to Yama, the god of death.
N03|Nurses of Kartikeya|Kṛttikā|The Pleiades. They nursed the god of war, and their sign is a knife.
N04|The Red One|Rohiṇī|Aldebaran, the favourite of the Moon's 27 wives. He neglected the others and was cursed to wane.
N05|The Deer's Head|Mṛgaśīrṣa|
N06|The Moist One|Ārdrā|Betelgeuse. Its sign is a teardrop, and it belongs to Rudra, the god of storms.
N07|The Restorers of Goods|Punarvasu|Castor and Pollux. They belong to Aditi, the mother of the gods.
N08|The Nourisher|Puṣya|Its sign is a cow's udder.
N09|The Embrace|Āśleṣā|Its sign is a snake.
N10|The Bountiful One|Maghā|Regulus. Its sign is a royal throne.
N11|The First Reddish One|Pūrva Phalgunī|The front legs of a bed.
N12|The Second Reddish One|Uttara Phalgunī|Denebola.
N13|The Hand|Hasta|The five stars of the Crow, as a hand.
N14|The Bright One|Citrā|Spica. Its sign is a pearl.
N15|The Very Good One|Svātī|Arcturus. Its sign is a young shoot, and it belongs to Vayu, the god of the wind.
N16|The Forked One|Viśākhā|Its sign is a triumphal arch.
N17|Follower of Rādhā|Anurādhā|Its sign is a lotus.
N18|The Eldest One|Jyeṣṭhā|Antares and a star on either side. It belongs to Indra, the king of the gods.
N19|The Root|Mūla|The tail of the Scorpion, as a bunch of roots.
N20|The First Invincible One|Pūrva Āṣāḍhā|Its sign is an elephant's tusk.
N21|The Second Invincible One|Uttara Āṣāḍhā|Its sign is an elephant's tusk.
N22|The Ear|Śravaṇa|Altair and a star on either side: the three footprints of Vishnu.
N23|The Most Famous One|Dhaniṣṭhā|The Dolphin. Its sign is a drum.|101958 101769 102281 102532 101958
N24|A Hundred Physicians|Śatabhiṣā|Its sign is an empty circle.
N25|First of the Blessed Feet|Pūrva Bhādrapadā|One side of the Great Square of Pegasus.
N26|Second of the Blessed Feet|Uttara Bhādrapadā|The other side of the Great Square of Pegasus.|1067 677
N27|The Prosperous One|Revatī|Its sign is a fish.
N28|The Invincible One|Abhijit|Vega. Later lists leave it out and count 27 mansions.
'''
# Chinese: Stellarium's 312 with lines. Better names, then facts
C_NAMES={'069':'Punitive Expedition','194':'Judge of Right and Wrong','196':'Judge of Rank','197':'Judge of Life','198':'Judge of Disaster and Good Fortune','227':"Judge of Animals' Age",'258':'Official for Earthworks','267':'Inner Seats of the Five Emperors','286':'Pasture Official','315':'Forest Official','005':'Southern Dipper','106':'Stored Water','054':'Pestle','076':'White Patches Nearby','265':'Wenchang','290':'Palace Guard','278':'Xuanyuan','226':'Celestial Rooster','195':'Lord of Monsters','162':'Judging'}
C_SAY={'014':'Lóuxiù','027':'Xīngxiù','089':'Guī','162':'Píng','205':'Tàizūn','224':'Tiānhuáng','235':'Tiānláo','105':'Jīshī','185':'Shéngōng','191':'Shuǐfǔ','192':'Shuǐwěi','193':'Shuǐwèi','013':'Liǔxiù','118':'Jiǔyóu','270':'Wǔ Zhūhóu','271':'Xīxián','303':'Yòuxiá','304':'Zhīnǚ','065':'Dìzuò'}
C_OWN={'027':'星宿','089':'龟','162':'平'}
BEASTS=[('Azure Dragon of the East','009 011 004 006 026 024 008'),('Black Tortoise of the North','005 016 017 028 023 018 002'),('White Tiger of the West','012 014 025 015 001 034 003'),('Vermilion Bird of the South','010 007 013 027 030 029 031')]
C_FACTS='''
009|Spica and a fainter star are the horns of the Azure Dragon. In early spring they rise at dusk, and the dragon is said to raise its head.
011|The neck of the Azure Dragon.
026|The heart of the Azure Dragon, with the red star Antares, the Fire Star. In autumn it sinks in the south-west after nightfall.
024|The tail of the Azure Dragon, curled like that of the Scorpion.
008|For shaking the chaff out of the grain. It also stands for the wind.
005|The Southern Dipper records births, the Northern Dipper deaths.
018|Together with the Wall it makes the Great Square of Pegasus.
002|The library of the emperor. Together with the Encampment it makes the Great Square of Pegasus.
015|The Pleiades.
001|The Hyades, as a net on a handle for catching hares. When the Moon was in it, people expected rain.
034|The head of the White Tiger.
003|Two quarrelling brothers in a legend: these stars and the Heart are never in the sky together.
007|Four faint stars around a hazy patch, the Beehive Cluster, which is called Cumulative Corpses.
013|The head of the Vermilion Bird.
027|The neck of the Vermilion Bird.
030|The crop of the Vermilion Bird.
029|The wings of the Vermilion Bird.
031|A chariot, with a linchpin on either side.
019|One of the two walls of the court from which the emperor and his ministers govern.
020|One of the two walls of the court from which the emperor and his ministers govern.
021|One of the two walls around the market of the sky. Its stars are named after states and regions of old China.
022|One of the two walls around the market of the sky. Its stars are named after states and regions of old China.
032|One of the two walls around the emperor's palace, at the pole of the sky. The Forbidden City in Beijing has its name from it.
033|One of the two walls around the emperor's palace, at the pole of the sky. The Forbidden City in Beijing has its name from it.
039|The carriage of the emperor. At nightfall its handle points east in spring, south in summer, west in autumn and north in winter.
300|The emperor's assistant, most likely Alcor, the small star beside Mizar in the Northern Dipper.
041|The crown prince, the emperor, a son, the empress and a faint star that marked the pole more than a thousand years ago.
083|The North Star of today is one of its stars.
093|Altair and a star on either side: the Cowherd with his two children. The Milky Way keeps him from the Weaving Girl.
304|Vega. She may meet the Cowherd once a year, on the seventh night of the seventh month, when magpies build a bridge over the Milky Way.
232|The place to cross the Milky Way.
234|Sirius. The wolf stands for raiders, and the Bow and Arrow is drawn against it.
097|The arrow is aimed at the Celestial Wolf, Sirius.
133|Canopus, the god of long life. From northern China it hardly clears the southern horizon, if at all.
047|It comes with a Screen and, further down, Excrement.
164|It screens the Toilet.
188|A single star below the Toilet.
087|A prison for the common people. It is the Northern Crown.
263|A famous charioteer with his horses. His Whip is beside him.
048|The whip of the charioteer Wang Liang.
296|The charioteer who drove King Mu to the far west.
272|The man who is said to have built the first chariot.
078|A builder whom a king saw in a dream and made his minister.
278|The name of the Yellow Emperor. The stars are a dragon that winds up from Regulus.
179|Three pairs of stars, the stairs between earth and heaven.
199|The four great rivers of old China: the Yangtze, the Yellow River, the Huai and the Ji.
213|It floats on the Milky Way, with the star Stored Water on board.
106|A single star: water in the hold of the Celestial Boat.
062|A great tomb. Algol is one of its stars.
105|A single star inside the Mausoleum.
104|The Beehive Cluster, a hazy patch between the stars of the Ghosts.
065|The throne of the emperor, in the middle of the market.
290|Its soldiers camp in groups of three. No other Chinese constellation has more stars.
135|The wall of the Palace Guard's camp.
042|Fomalhaut, the gate to the Palace Guard's camp.
266|The chariots of the five emperors. Capella is the brightest star.
222|Beside this star Chinese astronomers saw a new one appear in the year 1054. What is left of it is the Crab Nebula.
060|Arcturus, the brightest star in the northern half of the sky.
265|The god of literature, to whom students turn for help.
101|The emperor's gilded canopy for processions.
289|The star cluster Messier 7.
076|The white patches are the Magellanic Clouds.
109|The white patches are the Magellanic Clouds.
'''
SOUTHERN='044 071 076 090 091 094 103 109 113 128 144 145 146 148 157 177 182 183 184 187 192 275 284'.split()
def chinese():
    s=stellarium('chinese'); facts=dict(l.split('|',1) for l in C_FACTS.strip().split('\n')); beast={k:b for b,ks in BEASTS for k in ks.split()}; out=[]; bare=lambda x:re.sub(r'\s*\(.*\)$','',x)
    assert len(beast)==28 and len(SOUTHERN)==23
    for k,(en,own,say,ln) in s.items():
        if not ln: continue # stars that nobody has been able to identify
        fact=facts.pop(k,'')
        if k in beast and beast[k].split()[1] not in fact: fact=(fact+' ' if fact else '')+f'A mansion of the {beast[k]}.'
        if k in SOUTHERN: fact=(fact+' ' if fact else '')+'The Chinese sky ended north of here until the 17th century, when these stars were added after charts from Europe.'
        en=C_NAMES.get(k,bare(en)); out.append([k,en,C_OWN.get(k) or bare(own),C_SAY.get(k) or bare(say),int(k in beast),fact,lines(ln)])
    assert not facts,facts
    return out

PLACES={-1:[190.5,-62.5],-2:[193.5,-64],-3:[205,-61.5],-4:[217,-61],-5:[232,-57],-6:[246,-50],-7:[257,-40],-8:[246,-43],-9:[257,-49],-10:[268,-34]} # the emu's head, neck, body and legs, along the dark clouds
peoples=[
    ['boorong','Aboriginal (Boorong)','Boorong',people('boorong',BOORONG)],
    ['blackfoot','Blackfoot','Blackfoot',people('blackfoot',BLACKFOOT)],
    ['chinese','Chinese','Chinese',chinese()],
    ['hawaiian','Hawaiian','Hawaiian',people('hawaiian_starlines',HAWAIIAN)],
    ['indian','Indian','Indian',people('indian',INDIAN,True)],
    ['maori','Māori','Māori',people('',MAORI)],
    ['navajo','Navajo','Navajo',people('',NAVAJO)],
    ['norse','Norse','Norse',people('norse',NORSE)],
    ['sami','Sámi','Sámi',people('sami',SAMI)],
    ['tukano','Tukano (Amazon)','Tukano',people('tukano',TUKANO)]]
used={int(h) for p in peoples for c in p[3] for h in re.split('[ ,]',c[6])}
more={h:(PLACES[h]+[99] if h<0 else stars[h]) for h in sorted(used-kept)}
json.dump({'peoples':peoples,'more':more},open('data/skies.json','w'),ensure_ascii=False,separators=(',',':'))
for p in peoples: print(p[0],len(p[3]),'without a fact:',sum(not c[5] for c in p[3]))
print(len(used),'stars,',len(more),'of them only here;',os.path.getsize('data/skies.json'),'bytes')
