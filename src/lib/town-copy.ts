import { placeTitle } from "@/lib/place-meta"
import { placeSlug, townPages } from "@/lib/places"

export type TownArticle = {
  description: string
  paragraphs: string[]
}

/**
 * Unique page copy for each kept town. Facts are only those already published
 * on the site, or straight-line miles and compass bearings stored in places.ts.
 * The 50-mile round is the coverage stated on the home page.
 */
export const townCopy: Record<string, TownArticle> = {
  "long-bennington": {
    description:
      "Sell vinyl records in Long Bennington, Lincolnshire. Steven Gee of Pink Moon Records comes from Bottesford to view 1960s and 1970s rock at your own home.",
    paragraphs: [
      "Long Bennington is one of the closer places I will come to. It is in Lincolnshire, about 3.6 miles north-east of Bottesford in a straight line. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir, so this is not a long way for me.",
      "Pink Moon Records is just me. There is no shop, and this is not a business. I buy vinyl for my own shelves. If the records are in Long Bennington, I will come and view them at your home. I would rather do that than have them posted to me.",
      "## A few records are reason enough",
      "Anywhere nearby, a few records are worth an email, and Long Bennington is nearby. A short row on a bookcase, a crate in the spare room, or two boxes that have sat in a loft will do. They may not have been played for years. Email me before they go to the tip. Any situation or quantity is always considered.",
      "The same note is enough if you are clearing a house, moving to somewhere smaller, or sorting records a parent or relative left behind. You do not have to learn the names on the labels. Say there are boxes, and tell me the place. If you are in a village around Long Bennington, name that village. I cover the surrounding villages as well.",
      "## What I hope is in the boxes",
      "Rock from the 1960s and 1970s is the music I have loved longest, and I mean any type of it: psychedelic, blues rock, hard rock, progressive, folk rock, heavy rock, early heavy metal, garage and freakbeat. Albums, singles and box sets, in their sleeves if you still have them. I will look at plain, played, well-loved copies too.",
      "A house being emptied is seldom only rock. Tell me about the whole collection. I collect soul and Motown, country, folk, reggae, and mixed boxes from the loft. A good record is never turned away.",
      "I have written about [[/blog/selling-a-record-collection-near-bottesford|how a visit works]], about [[/blog/clearing-or-inheriting-records-near-bottesford|clearing a house or records you have inherited]], and about [[/blog/a-few-records-or-further-away|a few records, or a longer journey]].",
      "## Email me first",
      "Email is best: [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. I am happy to take a phone call too, on [[tel:+447359456528|07359 456528]]. A rough idea, or a few photos of the shelves or the boxes, is plenty. No full list is needed, as I can come round and look. Tell me you are in Long Bennington. My card is also on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  barrowby: {
    description:
      "Sell vinyl records in Barrowby, Lincolnshire. Steven Gee visits from Bottesford, and buys 1960s and 1970s rock vinyl and other records from your home.",
    paragraphs: [
      "Barrowby is in Lincolnshire, about 5 miles east of Bottesford in a straight line. Grantham is a little further east. I am Steven Gee, and I have already written that Barrowby is a place I visit, along with Manthorpe, Great Gonerby and Belton.",
      "There is no shop to bring the records to. Pink Moon Records is just me, at home in Bottesford, NG13, in the Vale of Belvoir. This is not a business. I buy vinyl for my own shelves, and I come to your home. I would rather view the records where they are than have them posted to me.",
      "## If the records are in Barrowby",
      "Tell me, and I will come and look. A few boxes that have not been played for years are reason enough. Anywhere nearby, a few records are worth an email. Email me before they go to the tip. The same is true if you are clearing a house, moving to somewhere smaller, or sorting vinyl a parent or relative left behind. You do not have to work out every sleeve first.",
      "If the collection is actually in Manthorpe, Great Gonerby or Belton, say so. Those are places I also visit. There is a page for [[/sell-vinyl-records/grantham|selling vinyl records in Grantham]], and a longer note on [[/blog/sell-my-record-collection-grantham|how to sell a record collection in Grantham]].",
      "## Played copies are welcome",
      "People apologise for the condition. You can leave that out. Original UK pressings and gatefold sleeves make me smile, and so do the old label designs, but I will look at plain, played, well-loved copies too. A record that has been on a turntable for years is still a record I want to hold. Albums, singles and box sets, in their sleeves if you still have them.",
      "Late 1960s and early 1970s rock is what I have loved longest, any type of it. Tell me about the rest as well: soul and Motown, country, folk, reggae, mixed boxes from the loft. A good record is never turned away. Any situation or quantity is always considered.",
      "I have also written about [[/blog/selling-a-record-collection-near-bottesford|how a visit works]] when the records are nearer Bottesford.",
      "## Email me first",
      "Start with an email to [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. A phone call is fine as well, on [[tel:+447359456528|07359 456528]]. Give me a rough idea of what is there, or attach a few photos. No full list is needed, because I can stand in the room and look. Say that you are in Barrowby. My card is on the Post Office notice board in the High Street, Bottesford.",
    ],
  },
  bingham: {
    description:
      "Sell vinyl records in Bingham, Nottinghamshire. Steven Gee of Pink Moon Records buys 1960s and 1970s rock, and other records, and comes to your own home.",
    paragraphs: [
      "Bingham is the town to the west of me. It is in Nottinghamshire, about 6.3 miles from Bottesford in a straight line. Radcliffe-on-Trent and Nottingham are further west again. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir, and Bingham is a place I visit.",
      "If you want to sell vinyl records in Bingham, you do not need to bring them anywhere. There is no shop. Pink Moon Records is just me, and this is not a business. I buy vinyl for my own shelves. I will come and see the records in the comfort of your own home. I would rather view them there than have them posted.",
      "## Nearby is enough for a few records",
      "Anywhere nearby, a few records are worth an email. A shelf in a spare room, boxes in the loft, or a pile in a house you are clearing: I will look at the collection where it is. They may not have been played for years. Email me before they go to the tip. If you are moving to somewhere smaller, or the records belonged to a parent or relative, say so. You do not have to learn the names on the labels. Any situation or quantity is always considered.",
      "If you are in a village between Bottesford and Bingham, tell me the name of the place. I cover the surrounding villages as well.",
      "## Rock first, and the rest of the shelf",
      "The records I hope to find first are late 1960s and early 1970s rock, and I mean any type of it. Original UK pressings, gatefold sleeves and the old label designs make me smile. Island pink label, Vertigo swirl, Harvest, Charisma, Deram, Atlantic plum, Parlophone and Immediate are names I like to see. Plain, played copies are welcome too.",
      "Tell me about the whole collection, not only the rock. I collect all kinds of music for my own shelves. If you are not sure they are my sort, I would rather see them than have you decide for me.",
      "I have written about [[/blog/sell-a-record-collection-in-nottingham|getting a collection ready in Nottingham]], which is further along the same way, and Bingham is named there as a place I visit. There is also [[/blog/selling-a-record-collection-near-bottesford|how a visit works]], and a [[/blog/clearing-or-inheriting-records-near-bottesford|note on house clearances and inherited records]].",
      "## Email me first",
      "Email is the best way to start: [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. Ring if you prefer, on [[tel:+447359456528|07359 456528]]. A rough idea of the collection, or a few photos, is enough. No full list is needed, as I can come round and look. Tell me you are in Bingham. My card is also on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  grantham: {
    description:
      "Sell your vinyl records in Grantham. Steven Gee of Pink Moon Records buys the collection at your home, within 50 miles of Bottesford. I look at sixties rock.",
    paragraphs: [
      "Grantham is in Lincolnshire, about 6.9 miles east of Bottesford in a straight line, near Manthorpe. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. If the records are in Grantham, tell me and I will come and view them at your home.",
      "There is no record shop to bring them to. Pink Moon Records is just me. This is not a business. I buy vinyl for my own shelves, and I come to you. I would rather view your records where they are than have them posted to me. For a good collection I will travel any distance.",
      "## Grantham, and the places beside it",
      "A few boxes in Grantham that have not been played for years are reason enough to write. Anywhere nearby, a few records are worth an email. Email me before they go to the tip. The same is true if you are clearing a house, moving to somewhere smaller, or sorting records a parent or relative left behind. You do not need a full list. A rough idea, or a few photos attached to the email, is plenty. Any situation or quantity is always considered.",
      "If the vinyl is in Manthorpe, Great Gonerby, [[/sell-vinyl-records/barrowby|Barrowby]] or Belton, say so. Those are places I also visit. Barrowby is a little closer to me, still to the east.",
      "## What I am hoping to find",
      "Rock from the 1960s and 1970s is the music I have loved longest, any type of it: psychedelic, blues rock, hard rock, progressive, folk rock, heavy rock, early heavy metal, garage and freakbeat. Albums, singles and box sets, in their sleeves if you still have them. Original UK pressings, gatefold sleeves and the old label designs make me smile. I will look at plain, played, well-loved copies too.",
      "Do not pull the rock out and leave the rest. I collect soul and Motown, country, folk, reggae, and mixed boxes from the loft. A good record is never turned away. If you are not sure, I would rather see the records than have you decide for me.",
      "There is a longer note on [[/blog/sell-my-record-collection-grantham|selling a record collection in Grantham]]. I have also written about [[/blog/selling-a-record-collection-near-bottesford|how a visit works]], about [[/blog/clearing-or-inheriting-records-near-bottesford|clearing a house or records you have inherited]], and about [[/blog/sell-a-record-collection-in-nottingham|getting a collection ready in Nottingham]].",
      "## Email me first",
      "Email is best: [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. I am happy to take a phone call too, on [[tel:+447359456528|07359 456528]]. Tell me you are in Grantham, or name the village. No full list is needed, as I can come round and look. My card is also on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  balderton: {
    description:
      "Sell vinyl records in Balderton, Nottinghamshire. Steven Gee visits from Bottesford and buys 1960s and 1970s rock vinyl, and other records, at your home.",
    paragraphs: [
      "Balderton is in Nottinghamshire, about 7.9 miles north of Bottesford in a straight line. Newark-on-Trent is a little further north. I am Steven Gee. In the note I wrote about Newark, Balderton is one of the places I also visit, with Hawton, Farndon and Coddington.",
      "I live in Bottesford, NG13, in the Vale of Belvoir. Pink Moon Records is just me. There is no shop, and this is not a business. I buy vinyl record collections for my own shelves. Tell me the records are in Balderton, and I will come and view them at your home. I would rather do that than have them posted to me.",
      "## Boxes, shelves, or a house being emptied",
      "A few boxes that have not been played for years are reason enough. Anywhere nearby, a few records are worth an email. Email me before they go to the tip. The records may be in the loft, still on the shelves, or piled in a room that is being cleared. They may have come with the house, or with a parent or relative. You do not have to learn the collection before you write. Any situation or quantity is always considered.",
      "If they are in Hawton, [[/sell-vinyl-records/farndon|Farndon]] or Coddington instead, say that. Those are places I also visit, and there is a page for [[/sell-vinyl-records/newark-on-trent|Newark-on-Trent]] if the house is in the town.",
      "## Leave the collection together",
      "Please leave the records together until I have looked. I collect more than the rock. The music I have loved longest is late 1960s and early 1970s rock, any type of it, on album, single or box set. Original UK pressings and gatefold sleeves are a joy, and played copies are welcome too. Soul and Motown, country, folk, reggae, and mixed boxes from the loft are welcome as well. A good record is never turned away.",
      "If you want to keep a few, keep them, and say so. Put them in another room, or name them in the email, and I will look at the rest. Do not make a pile for the tip before I have been.",
      "The longer Newark note is here: [[/blog/sell-vinyl-records-newark|how to sell vinyl records in Newark]]. I have also written about [[/blog/clearing-or-inheriting-records-near-bottesford|clearing a house or a collection you have inherited]].",
      "## Email me first",
      "A short email is enough. Write to [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]] and say the records are in Balderton. I am happy to take a call on [[tel:+447359456528|07359 456528]]. A rough idea, or a photo of the shelves or the boxes, will do. No full list is needed, as I can come round and look. My card is on the Post Office notice board in the High Street, Bottesford.",
    ],
  },
  farndon: {
    description:
      "Sell vinyl records in Farndon, Nottinghamshire. Steven Gee of Pink Moon Records comes from Bottesford to buy 1960s and 1970s rock and other vinyl at home.",
    paragraphs: [
      "Farndon is in Nottinghamshire, about 8.3 miles north of where I live. I am Steven Gee, in Bottesford, NG13, in the Vale of Belvoir. When I wrote about selling records in Newark, I named Farndon with Hawton, Balderton and Coddington as places I also visit.",
      "You do not bring the records to a counter. There is no shop. Pink Moon Records is just me, and this is not a business. I buy vinyl for my own shelves. I will come and see them in the comfort of your own home, and I would rather view them there than have them posted to me.",
      "## You do not have to know the labels",
      "If the records belonged to someone else, you may not know the names, or which years they come from. That is all right. Say it was a relative's, or that it came with the house. Or simply say there are boxes in Farndon and you would like me to see them. A few photos and the name of the place are plenty to start.",
      "Anywhere nearby, a few records are worth an email. A crate in the spare room is an ordinary way for them to turn up. Email me before they go to the tip. If this is a house being cleared, or a move to somewhere smaller, say which it is. Any situation or quantity is always considered.",
      "Hawton, [[/sell-vinyl-records/balderton|Balderton]] and Coddington are the other places I named beside Newark. If the records are in one of those, or in [[/sell-vinyl-records/newark-on-trent|Newark-on-Trent]] itself, tell me that instead.",
      "## What belongs with the rock",
      "I hope to find late 1960s and early 1970s rock: albums, singles and box sets, in their sleeves if you still have them. I will look at plain, played, well-loved copies. Keep inner sleeves, lyric sheets and posters with the record they belong to, if you know which one. If you are not sure, keep the loose paper in the same box. Do not throw it away because it looks like scrap.",
      "Tell me about the whole collection, not only the rock. Soul and Motown, country, folk, reggae, and mixed boxes from the loft are all part of what I collect. A good record is never turned away.",
      "Read [[/blog/sell-vinyl-records-newark|the Newark note]] if you want the longer version, and [[/blog/clearing-or-inheriting-records-near-bottesford|the note on records you have inherited]].",
      "## Email me first",
      "Email first, even if you only have a sentence: [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. You can ring [[tel:+447359456528|07359 456528]] as well. No full list is needed, as I can come round and look. Tell me you are in Farndon. My card is also on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  "newark-on-trent": {
    description:
      "Sell your vinyl records in Newark-on-Trent. Steven Gee of Pink Moon Records buys the collection at your home, within 50 miles of Bottesford. Hawton is nearby.",
    paragraphs: [
      "Newark-on-Trent is in Nottinghamshire, about 9.3 miles north of Bottesford in a straight line, near Hawton. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. Tell me the records are in Newark, and I will come and view them at your home.",
      "I would rather view your vinyl where it is than have it posted to me. There is no shop. Pink Moon Records is just me. This is not a business. I buy record collections for my own shelves. Newark is one of the places I will come to. For a good collection I will travel any distance, and anywhere nearby a few records are worth an email.",
      "## A clearance in Newark",
      "A few boxes that have sat unplayed are reason enough. Email me before they go to the tip. The records may be in the loft, still on the shelves, or piled in a room you are emptying. Leave them together until I have looked. If you want to keep some, keep them and say so. Any situation or quantity is always considered. You do not need a full list. A photo of the shelves, the boxes, or one sleeve on top will do.",
      "If the house is in Hawton, [[/sell-vinyl-records/balderton|Balderton]], [[/sell-vinyl-records/farndon|Farndon]] or Coddington, say so. Those are places I also visit. The home page also names [[/sell-vinyl-records/grantham|Grantham]], [[/sell-vinyl-records/bingham|Bingham]], and the villages back towards [[/|Bottesford]].",
      "## The records themselves",
      "Rock from the 1960s and 1970s is what I have loved longest, any type of it. Albums, singles and box sets. Original UK pressings, gatefold sleeves and labels such as Island pink label, Vertigo swirl, Harvest, Charisma, Deram, Atlantic plum, Parlophone and Immediate make me smile. I will look at plain, played copies too.",
      "I may be interested in more than that rock. Soul and Motown, country, folk, reggae, and mixed boxes from the loft are welcome. If you are not sure they are my sort, I would rather see them than have you decide for me. A good record is never turned away.",
      "The longer page about this town is [[/blog/sell-vinyl-records-newark|how to sell vinyl records in Newark]]. I have also written about [[/blog/sell-my-record-collection-grantham|selling a collection in Grantham]], about [[/blog/clearing-or-inheriting-records-near-bottesford|records you have inherited]], and about [[/blog/a-few-records-or-further-away|a few records, or a longer journey]].",
      "## Email me first",
      "You can simply write that you want to sell vinyl records in Newark. Email [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. A call is fine too, on [[tel:+447359456528|07359 456528]]. Newark is enough, or Newark-on-Trent, or the village if that is where the house is. No full list is needed, as I can come round and look. My card is on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  lowdham: {
    description:
      "Sell vinyl records in Lowdham, Nottinghamshire. Steven Gee of Pink Moon Records buys 1960s and 1970s rock vinyl and other records, and comes to your home.",
    paragraphs: [
      "Lowdham is in Nottinghamshire, about 9.7 miles north-west of Bottesford in a straight line. Southwell is further north-west. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir, and the round from here takes in parts of Nottinghamshire as well as Leicestershire and Lincolnshire.",
      "Pink Moon Records is just me. There is no shop, and this is not a business. I buy vinyl for my own shelves. If the records are in Lowdham, I will come and view them at your home. I would rather see them in the room than have them posted to me.",
      "## Write even if there are only a few",
      "People wait because there might be only a few boxes, or the sleeves are scuffed. Anywhere nearby, a few records are worth an email. A short row on a bookcase is a perfectly ordinary collection for me to come and see. For a good collection I will travel any distance. Any situation or quantity is always considered.",
      "Say if this is a house being cleared, a move to somewhere smaller, or records a parent or relative left behind. You do not have to sort the rock from everything else, and you do not have to clean them. I would rather see the records as they have been kept. Email me before they go to the tip.",
      "If you are in a village around Lowdham, tell me the name. I cover the surrounding villages as well. [[/sell-vinyl-records/southwell|Southwell]] is the town further north-west, if that is where the house actually is.",
      "## Sixties and seventies, and whatever sits with them",
      "What I want first is rock from the 1960s and 1970s, any type of it, including the singles as well as the albums. Gatefold sleeves and original UK pressings make me smile. Played, well-loved copies are not a reason to leave them out. Keep a tatty sleeve with the disc. A split corner is still part of the record.",
      "I collect other music for the same shelves: soul and Motown, country, folk, reggae, and mixed boxes from the loft. Tell me about the whole collection. A good record is never turned away.",
      "Two notes that cover this are [[/blog/selling-a-record-collection-near-bottesford|how a visit works]] and [[/blog/a-few-records-or-further-away|a few records, or a longer journey]].",
      "## Email me first",
      "Email is best: [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. Ring on [[tel:+447359456528|07359 456528]] if that is easier. Tell me you are in Lowdham, and give me a rough idea or a few photos. No full list is needed, as I can come round and look. My card is also on the Post Office notice board in the High Street, Bottesford.",
    ],
  },
  "radcliffe-on-trent": {
    description:
      "Sell vinyl records in Radcliffe-on-Trent. Steven Gee buys 1960s and 1970s rock on the way from Bottesford towards Nottingham, and views the records at home.",
    paragraphs: [
      "Radcliffe-on-Trent is in Nottinghamshire, about 9.9 miles west of Bottesford in a straight line. I have written that it is on the way towards Nottingham. Bingham is closer to me, on the same side of Bottesford. I am Steven Gee, and I live in Bottesford, NG13, in the Vale of Belvoir.",
      "If your records are in Radcliffe-on-Trent, say so. I will come and view them at your home. There is no shop to take them to. Pink Moon Records is just me, this is not a business, and I buy vinyl for my own shelves. I would rather view the records where they are than have them posted to me.",
      "## On the way towards Nottingham",
      "Anywhere nearby, a few records are worth an email. Two boxes from a loft, or a shelf that has not been played for years, is enough to write. For a good collection I will travel any distance, and that includes a collection further on in Nottingham. Any situation or quantity is always considered.",
      "Tell me if you are clearing a house, moving somewhere smaller, or sorting records you inherited. You do not have to learn the names on the labels. A rough count helps. A phone photo of the shelves helps too. If they are already in boxes from a move, leave them in the boxes. I can look through a box where it sits.",
      "[[/sell-vinyl-records/bingham|Bingham]] is a place I visit as well. [[/sell-vinyl-records/nottingham|Nottingham]] is further west, if the house is in the city rather than in Radcliffe.",
      "## Condition is not something to apologise for",
      "Dust is nothing to apologise for. Please do not deep-clean a record with household products before I come. Leave a gatefold closed. Original UK pressings matter to me, and the sleeve is part of that, even when the spine has gone soft. I will look at plain, played copies. The music I have loved longest is late 1960s and early 1970s rock, any type of it: albums, singles and box sets.",
      "I also collect soul and Motown, country, folk, reggae, and mixed boxes from the loft. Do not split the collection, unless you want to keep some. If you do, say so. A good record is never turned away.",
      "The Nottingham note, which names Radcliffe-on-Trent, is [[/blog/sell-a-record-collection-in-nottingham|how to get a collection ready]]. There is also [[/blog/a-few-records-or-further-away|a few records, or a longer journey]].",
      "## Email me first",
      "Write to [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]] and tell me the place. Radcliffe-on-Trent is enough. I will take a call on [[tel:+447359456528|07359 456528]] as well. No full list is needed, as I can come round and look. My card is on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  cotgrave: {
    description:
      "Sell vinyl records in Cotgrave, Nottinghamshire. Steven Gee of Pink Moon Records buys 1960s and 1970s rock vinyl, and other records, and comes to your home.",
    paragraphs: [
      "Cotgrave is in Nottinghamshire, about 11.1 miles west of Bottesford in a straight line. Radcliffe-on-Trent is closer to me, and also to the west. Nottingham is further west. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir.",
      "Pink Moon Records is just me. There is no shop, and this is not a business. I buy vinyl for my own shelves. Tell me the records are in Cotgrave and I will come and view them at your home. I would rather stand in the room and look than have the boxes posted.",
      "## A few records, or a collection worth the journey",
      "Anywhere nearby, a few records are worth an email. For a good collection I will travel any distance. If you have been waiting because Cotgrave feels a step further out than Bingham, write anyway and tell me what you have. Any situation or quantity is always considered. Email me before the records go to the tip.",
      "A clearance, a move to somewhere smaller, or a collection you inherited: say which it is, if you know. If you do not know the story, say there are boxes and you would like me to see them. You do not need to pull the famous names out first. Mixed boxes from the loft are welcome.",
      "If the house is in [[/sell-vinyl-records/radcliffe-on-trent|Radcliffe-on-Trent]] or in [[/sell-vinyl-records/nottingham|Nottingham]], say that. Those pages are there, and the villages around Cotgrave are covered too. Tell me the name of the place.",
      "## What I would like to see",
      "Late 1960s and early 1970s rock is the music I have loved longest, and I mean any type of it, not only the well-known albums. Singles from those years interest me as much as a shelf of LPs. Box sets too, in the box if you still have it. Original UK pressings and gatefold sleeves make me smile. Played copies are welcome. I will not ask you to make them shine.",
      "The rest of the shelf matters. I collect soul and Motown, country, folk and reggae for myself. Tell me about the whole collection, not only the rock. A good record is never turned away.",
      "I have written about [[/blog/sell-a-record-collection-in-nottingham|selling a collection in Nottingham]] and about [[/blog/a-few-records-or-further-away|a few records, or further away]].",
      "## Email me first",
      "Email is the way to start: [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. A phone call on [[tel:+447359456528|07359 456528]] is fine if you would rather talk. Give me a rough idea, or attach a few photos. No full list is needed, as I can come round and look. Tell me you are in Cotgrave. My card is also on the Post Office notice board in the High Street, Bottesford.",
    ],
  },
  southwell: {
    description:
      "Sell vinyl records in Southwell, Nottinghamshire. Steven Gee of Pink Moon Records buys 1960s and 1970s rock and other vinyl, and he views them at your home.",
    paragraphs: [
      "Southwell is in Nottinghamshire, about 11.2 miles north-west of Bottesford in a straight line. Lowdham is also north-west, and a little closer to me. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. The places I cover run into Nottinghamshire, Leicestershire and Lincolnshire.",
      "If you want to sell records in Southwell, I come to the house. There is no shop. Pink Moon Records is just me, and this is not a business. I buy vinyl for my own shelves. I would rather view your records where they are than have them posted to me. For a good collection I will travel any distance.",
      "## Do not wait on a perfect list",
      "A rough idea is enough. A few photos of the shelves, the boxes, or one sleeve on top are enough. No full list is needed, because I can come round and look. Anywhere nearby, a few records are worth an email. If the journey feels longer than a village next to Bottesford, write anyway and say what is there. Any situation or quantity is always considered.",
      "Records from a house being cleared often look untidy. They may be in the loft, or still on the shelves, or piled in a room that is being emptied. They may not have been played for years. That is a common way for a collection to turn up. Email me before they go to the tip. If you inherited them, you do not have to learn the labels first.",
      "[[/sell-vinyl-records/lowdham|Lowdham]] is the closer page if that is the place. Villages around Southwell are welcome too. Tell me the name.",
      "## The music",
      "I have loved rock from the 1960s and 1970s longest, any type of it: psychedelic, blues rock, hard rock, progressive, folk rock, heavy rock, early heavy metal, garage and freakbeat. Albums, singles and box sets. I will look at plain, played, well-loved copies, not only clean original UK pressings and gatefold sleeves.",
      "Bring the whole collection into the email, not a shortlist of the rock. Soul and Motown, country, folk, reggae, and mixed boxes from the loft all belong in the note. A good record is never turned away. If you want to keep a few for yourself, keep them and tell me.",
      "[[/blog/a-few-records-or-further-away|A few records, or a longer journey]] is the note for a house that feels further off. [[/blog/selling-a-record-collection-near-bottesford|How a visit works]] is the one for the call itself. [[/blog/clearing-or-inheriting-records-near-bottesford|Clearing a house]] covers records you have inherited.",
      "## Email me first",
      "Email [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]] and say Southwell. I am happy to take a phone call on [[tel:+447359456528|07359 456528]]. My card is also on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  "melton-mowbray": {
    description:
      "Sell vinyl records in Melton Mowbray, Leicestershire. Steven Gee will travel from Bottesford for a good collection of 1960s and 1970s rock and other records.",
    paragraphs: [
      "Melton Mowbray is in Leicestershire, about 12.7 miles south of Bottesford in a straight line. People sometimes wait before they write, because it feels awkward to ask someone in Bottesford to make the journey. Write anyway. I am Steven Gee. For a good collection I will travel any distance, and I have said so about Melton Mowbray in particular.",
      "I live in Bottesford, NG13, in the Vale of Belvoir. Pink Moon Records is just me. There is no shop, and this is not a business. I buy vinyl for my own shelves. I will come and see the records in the comfort of your own home. I would rather view them there than have them posted to me.",
      "## Long Clawson is on the way, and Melton is the town",
      "Long Clawson is out towards Melton Mowbray. If your records are there, or in a village close by, say so. I cover the surrounding villages as well. Name the place in the email and I will say if I can come. A good collection in Melton itself is a journey I will make.",
      "A few boxes are still worth a note. Say how many, roughly, and whether this is a house being cleared, a move to somewhere smaller, or records a parent or relative left behind. You do not have to learn the names on the labels. Any situation or quantity is always considered.",
      "## What I am hoping to find south of the Vale",
      "The same music I look for at home. Late 1960s and early 1970s rock, any type of it: psychedelic, blues rock, hard rock, progressive, folk rock, heavy rock, early heavy metal, garage and freakbeat. Albums, singles and box sets, in their sleeves if you still have them. Original UK pressings and gatefold sleeves make me smile. Plain, played, well-loved copies are welcome too.",
      "A house being emptied is seldom only rock. Tell me about soul and Motown, country, folk, reggae, and mixed boxes from the loft. A good record is never turned away. If you are not sure they are my sort, send the rough idea anyway.",
      "The piece that names Melton Mowbray is [[/blog/a-few-records-or-further-away|a few records, or a longer journey]]. There is also [[/blog/clearing-or-inheriting-records-near-bottesford|clearing a house or records you have inherited]], and [[/blog/selling-a-record-collection-near-bottesford|how a visit from Bottesford works]].",
      "## Email me first",
      "Email is best: [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. I am happy to take a phone call on [[tel:+447359456528|07359 456528]]. Tell me the records are in Melton Mowbray, or name the village. A rough idea or a few photos is enough. No full list is needed, as I can come round and look. My card is on the Post Office notice board in the High Street, Bottesford.",
    ],
  },
  nottingham: {
    description:
      "Sell your vinyl records in Nottingham. Steven Gee of Pink Moon Records buys the collection at your home, within 50 miles of Bottesford. Bingham is on the way.",
    paragraphs: [
      "Nottingham is about 14.9 miles west of Bottesford in a straight line, in Nottinghamshire. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. If you want to sell a record collection in Nottingham, you do not need a long clear-out first, and you do not bring the records to a counter.",
      "There is no shop. Pink Moon Records is just me. This is not a business. I buy vinyl for my own shelves. I will come and see the records in the comfort of your own home. I would rather view them where they are than have them posted to me. For a good collection I will travel any distance, and that includes a collection in Nottingham. Anywhere nearby, a few records are worth an email.",
      "## Radcliffe and Bingham are on the way",
      "[[/sell-vinyl-records/radcliffe-on-trent|Radcliffe-on-Trent]] is on the way towards Nottingham. [[/sell-vinyl-records/bingham|Bingham]] is a place I visit as well. If the records are in either of those, or in the city, say so. A shelf in a spare room is a normal way for records to turn up. So is a run of boxes in the loft, or a pile in a house you are clearing.",
      "You do not have to sort the collection, and you do not have to clean very much. I would rather see the records as they have been kept. Any situation or quantity is always considered. Do not split the collection before I have seen it, unless you want to keep some. If you do, put those aside and say so.",
      "Rock from the 1960s and 1970s is the music I have loved longest, any type of it. The records wanted first are late 1960s and early 1970s rock: albums, singles and box sets. Original UK pressings, gatefold sleeves and labels such as Island pink label, Vertigo swirl, Harvest, Charisma, Deram, Atlantic plum, Parlophone and Immediate make me smile. Played copies are welcome. I also collect soul and Motown, country, folk, reggae, and mixed boxes from the loft. A good record is never turned away.",
      "The long note on getting a collection ready is [[/blog/sell-a-record-collection-in-nottingham|selling a record collection in Nottingham]]. I have also written about [[/blog/a-few-records-or-further-away|a few records, or a longer journey]], and about [[/blog/selling-a-record-collection-near-bottesford|how a visit works]].",
      "## Email me first",
      "A useful email can be short. Write that you want to sell vinyl records in Nottingham, with a rough count and a phone photo. Send it to [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. You can ring [[tel:+447359456528|07359 456528]]. No full list is needed, as I can come round and look. My card is also on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  oakham: {
    description:
      "Sell vinyl records in Oakham, Leicestershire. Steven Gee of Pink Moon Records will travel from Bottesford for a good collection of 1960s and 1970s rock vinyl.",
    paragraphs: [
      "Oakham is listed here as Leicestershire, about 18.9 miles south of Bottesford in a straight line. Melton Mowbray is also south, and closer. [[/sell-vinyl-records/leicester|Leicester]] is further to the south-west. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. For a good collection I will travel any distance. Write from Oakham, or from wherever the house is, and name the town.",
      "Pink Moon Records is just me. There is no shop, and this is not a business. I buy vinyl for my own shelves. I will come and see the records in the comfort of your own home. I would rather view them there than have them posted to me.",
      "## If the journey is the thing that has stopped you writing",
      "People often wait when the house is in Nottingham or Melton Mowbray, because the journey from Bottesford feels awkward. Oakham is further still. It is still worth the email. Tell me what you have, and that it is in Oakham. A good collection is a journey I will make.",
      "[[/sell-vinyl-records/melton-mowbray|Melton Mowbray]] has its own page if that is the nearer town. Villages between here and Oakham are covered too. Say the name of the place. Any situation or quantity is always considered.",
      "## The same records I look for at home",
      "Late 1960s and early 1970s rock, any type of it, is still what I have loved longest. Albums, singles and box sets, in their sleeves if you still have them. Original UK pressings and gatefold sleeves make me smile. Played, well-loved copies are welcome.",
      "Tell me about the whole collection. I collect soul and Motown, country, folk, reggae, and mixed boxes from the loft. A good record is never turned away.",
      "The note that covers a longer journey is [[/blog/a-few-records-or-further-away|a few records, or further away]]. [[/blog/selling-a-record-collection-near-bottesford|How a visit works]] is the same whether I am in Bottesford or further south. [[/blog/clearing-or-inheriting-records-near-bottesford|Clearing a house, or records you have inherited]] is the one to read if the collection was never really yours.",
      "## Email me first",
      "Email [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]] and tell me the records are in Oakham. I am happy to take a phone call on [[tel:+447359456528|07359 456528]]. A rough idea, or a few photos, is plenty. No full list is needed, as I can come round and look. My card is also on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  sleaford: {
    description:
      "Sell your vinyl records in Sleaford. Steven Gee of Pink Moon Records buys the collection at your home, within 50 miles of Bottesford. I still come to Sleaford.",
    paragraphs: [
      "Sleaford is in Lincolnshire, about 16.8 miles east of Bottesford in a straight line. Grantham is also east, and much closer to me. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. I buy record collections within about 50 miles of Bottesford, so Sleaford is a town I will come to.",
      "You do not bring the records to a counter. There is no shop. Pink Moon Records is just me, and this is not a business. I buy vinyl for my own shelves. I will come and view them at your home, and I would rather do that than have them posted to me.",
      "## Grantham is nearer, and the villages count too",
      "There is already a page for [[/sell-vinyl-records/grantham|selling vinyl records in Grantham]], and a longer note on [[/blog/sell-my-record-collection-grantham|how to sell a record collection in Grantham]]. If the house is in Grantham, use that. If it is in Sleaford, tell me so. If it is in a village around Sleaford, name the village. I cover the surrounding villages as well.",
      "A few boxes that have sat unplayed are reason enough. Email me before they go to the tip. The records may be in the loft, still on the shelves, or piled in a room that is being cleared. They may have come with the house, or with a parent or relative. You do not have to learn the collection before you write. Any situation or quantity is always considered.",
      "## You do not have to know the years",
      "If the records belonged to someone else, you may not know the names, or which years they come from. That is all right. Say there are boxes in Sleaford and you would like me to see them. A few photos and the name of the place are plenty to start.",
      "What I hope to find is the same music I look for at home. Late 1960s and early 1970s rock, any type of it: albums, singles and box sets, in their sleeves if you still have them. I will look at plain, played copies. Soul and Motown, country, folk, reggae, and mixed boxes from the loft are welcome as well. A good record is never turned away.",
      "I have also written about [[/blog/clearing-or-inheriting-records-near-bottesford|clearing a house or records you have inherited]], and about [[/blog/selling-a-record-collection-near-bottesford|how a visit from Bottesford works]].",
      "## Email me first",
      "A short email is enough. Write to [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]] and say the records are in Sleaford. I am happy to take a call on [[tel:+447359456528|07359 456528]]. No full list is needed, as I can come round and look. My card is on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  loughborough: {
    description:
      "Sell vinyl records in Loughborough, Leicestershire. Steven Gee of Pink Moon Records buys 1960s and 1970s rock vinyl, and other records, from your home.",
    paragraphs: [
      "Loughborough is in Leicestershire, about 20.6 miles south-west of Bottesford in a straight line. Nottingham is closer to me, and more to the west. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. I buy record collections within about 50 miles of Bottesford.",
      "Pink Moon Records is just me. There is no shop, and this is not a business. I buy vinyl for my own shelves. Tell me the records are in Loughborough and I will come and see them in the comfort of your own home. I would rather stand in the room and look than have the boxes posted.",
      "## Further out than Nottingham, and still in reach",
      "[[/sell-vinyl-records/nottingham|Nottingham]] is a place I will come to, and [[/sell-vinyl-records/cotgrave|Cotgrave]] is on that western side as well. Loughborough is further from me, and more to the south-west. If you have been waiting because it feels a step past Nottingham, write and tell me what you have. A few records are worth an email.",
      "Say if this is a house being cleared, a move to somewhere smaller, or records a parent or relative left behind. You do not need a full list. If you are in a village around Loughborough, tell me the name of the place. I cover the surrounding villages as well. [[/sell-vinyl-records/leicester|Leicester]] is further from me again, still to the south-west, if the house is in the city rather than the town.",
      "## Played copies, and the rest of the shelf",
      "Please do not apologise for the condition. Dust is nothing to worry about, and I will look at plain, played, well-loved copies. Original UK pressings and gatefold sleeves make me smile. Late 1960s and early 1970s rock is what I have loved longest, any type of it, on album, single or box set.",
      "Leave the collection together until I have looked. I collect soul and Motown, country, folk, reggae, and mixed boxes from the loft, not only the rock. A good record is never turned away. Any situation or quantity is always considered. Email me before they go to the tip.",
      "The Nottingham note, on getting a collection ready, is [[/blog/sell-a-record-collection-in-nottingham|here]]. I have also written about [[/blog/a-few-records-or-further-away|a few records, or a longer journey]], and about [[/blog/selling-a-record-collection-near-bottesford|how a visit works]].",
      "## Email me first",
      "Start with an email to [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. A phone call is fine as well, on [[tel:+447359456528|07359 456528]]. Give me a rough idea of what is there, or attach a few photos. No full list is needed, because I can come round and look. Say that you are in Loughborough. My card is on the Post Office notice board in the High Street, Bottesford.",
    ],
  },
  lincoln: {
    description:
      "Sell your vinyl records in Lincoln. Steven Gee of Pink Moon Records buys the collection at your home, within 50 miles of Bottesford. I still come up to Lincoln.",
    paragraphs: [
      "Lincoln is in Lincolnshire, about 22.6 miles north-east of Bottesford in a straight line. Newark-on-Trent is north of me, and much closer. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. I buy record collections within about 50 miles of Bottesford, and Lincoln is inside that.",
      "I come to the house. There is no shop. Pink Moon Records is just me, and this is not a business. I buy vinyl for my own shelves. I would rather view your records where they are than have them posted to me.",
      "## Newark is closer, to the north",
      "I have already written about [[/blog/sell-vinyl-records-newark|selling vinyl records in Newark]]. [[/sell-vinyl-records/newark-on-trent|Newark-on-Trent]] is one of the places I will come to. Lincoln is further north-east. [[/sell-vinyl-records/sleaford|Sleaford]] is the other Lincolnshire town on these pages, and it lies more to the east. If the house is in Newark, Sleaford, Lincoln, or a village around Lincoln, tell me the name. I cover the surrounding villages as well.",
      "## Leave them together",
      "A few boxes that have not been played for years are reason enough to write. Email me before they go to the tip. Leave the records together until I have looked. If you want to keep some, keep them and say so. You do not need a full list. A photo of the shelves, the boxes, or one sleeve on top will do. Any situation or quantity is always considered.",
      "Rock from the 1960s and 1970s is what I have loved longest, any type of it. Albums, singles and box sets. I will look at plain, played, well-loved copies, not only clean original UK pressings and gatefold sleeves. I may be interested in more than that rock. Soul and Motown, country, folk, reggae, and mixed boxes from the loft are welcome. If you are not sure they are my sort, I would rather see them than have you decide for me. A good record is never turned away.",
      "The note for a longer journey is [[/blog/a-few-records-or-further-away|a few records, or further away]]. [[/blog/clearing-or-inheriting-records-near-bottesford|Clearing a house, or records you have inherited]] is the one to read if the collection was never really yours. [[/blog/selling-a-record-collection-near-bottesford|How a visit works]] is the same from Lincoln as it is from the Vale.",
      "## Email me first",
      "You can simply write that you want to sell vinyl records in Lincoln. Email [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. A call is fine too, on [[tel:+447359456528|07359 456528]]. Lincoln is enough, or the village if that is where the house is. No full list is needed, as I can come round and look. My card is on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  stamford: {
    description:
      "Sell your vinyl records in Stamford. Steven Gee of Pink Moon Records buys the collection at your home, within 50 miles of Bottesford. I still come to Stamford.",
    paragraphs: [
      "Stamford is in Lincolnshire, about 24.1 miles south-east of Bottesford in a straight line. Oakham is closer to me, and more due south. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. I buy record collections within about 50 miles of Bottesford. Stamford is inside that.",
      "Pink Moon Records is just me. There is no shop, and this is not a business. I buy vinyl for my own shelves. I will come and see the records in the comfort of your own home. I would rather view them there than have them posted to me.",
      "## South-east of the Vale",
      "[[/sell-vinyl-records/oakham|Oakham]] is closer to me, and it is the nearest of these towns to Stamford. [[/sell-vinyl-records/grantham|Grantham]] is much closer to me, to the east. [[/sell-vinyl-records/melton-mowbray|Melton Mowbray]] is also south, and closer than Stamford. If the records are in one of those, say so. If they are in Stamford, or in a village around the town, name the place. I cover the surrounding villages as well.",
      "Do not wait on a perfect list. A rough idea is enough. Anywhere nearby, a few records are worth an email. Say if this is a house being cleared, a move to somewhere smaller, or records you inherited. Email me before they go to the tip. Any situation or quantity is always considered.",
      "## Labels, sleeves, and played copies",
      "Late 1960s and early 1970s rock is what I hope to find first, any type of it: albums, singles and box sets. Original UK pressings, gatefold sleeves and the old label designs make me smile. Island pink label, Vertigo swirl, Harvest, Charisma, Deram, Atlantic plum, Parlophone and Immediate are names I like to see. Played copies are welcome. You do not have to check each one.",
      "Bring the whole collection into the email, not a shortlist of the rock. Soul and Motown, country, folk, reggae, and mixed boxes from the loft all belong in the note. A good record is never turned away. If you want to keep a few for yourself, keep them and tell me.",
      "[[/blog/a-few-records-or-further-away|A few records, or a longer journey]] is the note for a house further off. [[/blog/selling-a-record-collection-near-bottesford|How a visit works]] covers the call itself. There is also [[/blog/sell-my-record-collection-grantham|a note on selling a collection in Grantham]], the Lincolnshire town closer to me.",
      "## Email me first",
      "Email [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]] and say Stamford. I am happy to take a phone call on [[tel:+447359456528|07359 456528]]. Tell me the village if the house is not in the town. No full list is needed, as I can come round and look. My card is also on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  leicester: {
    description:
      "Sell vinyl records in Leicester. Steven Gee of Pink Moon Records buys 1960s and 1970s rock vinyl and comes from Bottesford to view them at your own home.",
    paragraphs: [
      "Leicester is in Leicestershire, about 25.3 miles south-west of Bottesford in a straight line. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. I buy record collections within about 50 miles of Bottesford, and Leicester is inside that.",
      "There is no shop to bring the records to. Pink Moon Records is just me, and this is not a business. I buy vinyl for my own shelves. If the records are in Leicester, I will come and view them at your home. I would rather do that than have them posted to me.",
      "## If the city feels too far to ask",
      "People wait when the house is in a city, because the journey from the Vale feels awkward. Write anyway, and tell me what you have. Anywhere nearby, a few records are worth an email. Email me before they go to the tip. Any situation or quantity is always considered.",
      "[[/sell-vinyl-records/loughborough|Loughborough]] is also south-west, and closer to me. [[/sell-vinyl-records/melton-mowbray|Melton Mowbray]] is more due south, and closer again. If the house is in either of those, say so. If you are in a village around Leicester, name the village. I cover the surrounding villages as well.",
      "## What I am hoping to find",
      "Rock from the 1960s and 1970s is the music I have loved longest, and I mean any type of it. Albums, singles and box sets, in their sleeves if you still have them. Original UK pressings and gatefold sleeves make me smile. Plain, played, well-loved copies are welcome too.",
      "Tell me about the whole collection, not only the rock. I collect soul and Motown, country, folk, reggae, and mixed boxes from the loft. A good record is never turned away. You do not have to learn the names on the labels. A house being emptied, a move to somewhere smaller, or records a parent or relative left behind: say which it is.",
      "I have written about [[/blog/a-few-records-or-further-away|a few records, or a longer journey]], which is the note for a house that feels further off. There is also [[/blog/selling-a-record-collection-near-bottesford|how a visit works]], and [[/blog/clearing-or-inheriting-records-near-bottesford|clearing a house or records you have inherited]].",
      "## Email me first",
      "Email is best: [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. I am happy to take a phone call too, on [[tel:+447359456528|07359 456528]]. Tell me you are in Leicester, or name the village. A rough idea, or a few photos of the shelves or the boxes, is plenty. No full list is needed, as I can come round and look. My card is also on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  mansfield: {
    description:
      "Sell your vinyl records in Mansfield. Steven Gee of Pink Moon Records buys the collection at your home, about 21.6 miles north-west of Bottesford. I come.",
    paragraphs: [
      "Mansfield is in Nottinghamshire, about 21.6 miles north-west of Bottesford in a straight line. Nottingham is to the west. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. I buy record collections within about 50 miles of Bottesford, so Mansfield is a town I will come to.",
      "You do not bring the records to a counter. There is no shop. Pink Moon Records is just me, and this is not a business. I buy vinyl for my own shelves. I will come and see the records in the comfort of your own home. I would rather view them there than have them posted to me.",
      "## Nottingham is closer, and Mansfield is in reach",
      "[[/sell-vinyl-records/nottingham|Nottingham]] already has a page, and it is the city I pass on the way towards Mansfield. [[/sell-vinyl-records/worksop|Worksop]] and [[/sell-vinyl-records/chesterfield|Chesterfield]] are further north-west, still inside the same round. If the house is in one of those, say so. If the records are in Mansfield, or in a village around the town, tell me the name of the place. I cover the surrounding villages as well.",
      "A few boxes that have not been played for years are reason enough to write. Email me before they go to the tip. They may be in the loft, still on the shelves, or piled in a room you are emptying. They may have come with the house, or with a parent or relative. You do not have to learn the names on the labels. Any situation or quantity is always considered.",
      "## LPs, singles, and the rest of the shelf",
      "Rock from the 1960s and 1970s is the music I have loved longest, and I mean any type of it. Albums, singles and box sets, in their sleeves if you still have them. I will look at LPs, 12-inch singles and 7-inch singles. Original UK pressings and gatefold sleeves make me smile. Plain, played, well-loved copies are welcome too.",
      "Soul, jazz, indie, punk and reggae belong in the same note. So does a collection that fills a house, a house clearance, or records you have inherited. A good record is never turned away.",
      "There is a longer note on [[/blog/sell-a-record-collection-in-nottingham|selling a collection in Nottingham]], and on [[/blog/clearing-or-inheriting-records-near-bottesford|records you have inherited]].",
      "## The form on this page",
      "Use the form and the note comes straight to me. A short line is enough: what the records are, and that they are in Mansfield. Leave a phone number, an email, or both. You can also ring [[tel:+447359456528|07359 456528]], or write to [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. No full list is needed, as I can come round and look. My card is also on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  derby: {
    description:
      "Sell your vinyl records in Derby. Steven Gee of Pink Moon Records buys the collection at your home, about 28.1 miles west of Bottesford. I will visit.",
    paragraphs: [
      "Derby is in Derbyshire, about 28.1 miles west of Bottesford in a straight line. Nottingham is on the way, and closer to me. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. I buy record collections within about 50 miles of Bottesford. Derby is inside that, so write if the records are there.",
      "There is no shop to bring them to. Pink Moon Records is just me. This is not a business. I buy vinyl for my own shelves, and I come to your home. I would rather stand in the room and look than have the boxes posted.",
      "## Past Nottingham, still a journey I make",
      "People sometimes wait because Derby feels a long way from the Vale. It is further than Nottingham, and I will still come for a collection. [[/sell-vinyl-records/nottingham|Nottingham]] is the page to use if the house is in the city. [[/sell-vinyl-records/loughborough|Loughborough]] is south-west of me, and [[/sell-vinyl-records/leicester|Leicester]] is further south-west again. If the records are in Derby, say Derby. If they are in a village around the city, name the village. I cover the surrounding villages as well.",
      "A shelf in a spare room, boxes in the loft, or a pile in a house you are clearing: I will look at the collection where it is. You do not have to sort the rock from everything else, and you do not have to clean them. Any situation or quantity is always considered. Email me before they go to the tip.",
      "## What belongs in the note",
      "Late 1960s and early 1970s rock is what I hope to find first, any type of it, on LP, 12-inch or 7-inch. Singles interest me as much as a shelf of albums. Box sets too, in the box if you still have it. Played copies are welcome.",
      "Tell me about soul, jazz, indie, punk and reggae as well. A house clearance and a collection you have inherited are ordinary reasons to write. A good record is never turned away.",
      "[[/blog/sell-a-record-collection-in-nottingham|Getting a collection ready in Nottingham]] is the longer note for the city on the way. [[/blog/a-few-records-or-further-away|A few records, or a longer journey]] is the one for a house that feels further off.",
      "## The form on this page",
      "The form sends the note straight to me. Say the records are in Derby, and give me a rough idea. A phone number or an email is enough, and both is fine. You can ring [[tel:+447359456528|07359 456528]] or email [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]] if you would rather. No full list is needed, as I can come round and look. My card is on the Post Office notice board in the High Street, Bottesford.",
    ],
  },
  worksop: {
    description:
      "Sell your vinyl records in Worksop. Steven Gee of Pink Moon Records buys the collection at your home, about 28.4 miles north-west of Bottesford. I will come.",
    paragraphs: [
      "Worksop is in Nottinghamshire, about 28.4 miles north-west of Bottesford in a straight line. Mansfield is also north-west, and closer to me. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. I buy record collections within about 50 miles of Bottesford, and Worksop is inside that.",
      "Pink Moon Records is just me. There is no shop, and this is not a business. I buy vinyl for my own shelves. Tell me the records are in Worksop and I will come and see them in the comfort of your own home. I would rather view them there than have them posted to me.",
      "## Mansfield is nearer, and the villages count",
      "[[/sell-vinyl-records/mansfield|Mansfield]] is the closer town on this side of Bottesford. [[/sell-vinyl-records/chesterfield|Chesterfield]] is a step further north-west, in Derbyshire. [[/sell-vinyl-records/newark-on-trent|Newark-on-Trent]] is much closer to me, to the north. If the house is in one of those, use that page. If it is in Worksop, or in a village around the town, tell me the name. I cover the surrounding villages as well.",
      "Do not wait on a perfect list. A rough idea is enough. A few photos of the shelves, the boxes, or one sleeve on top will do. A few records are worth an email. Worksop is inside the round. Any situation or quantity is always considered. Email me before they go to the tip.",
      "## Sixties and seventies, and whatever sits with them",
      "What I want first is rock from the 1960s and 1970s, any type of it, including the singles as well as the albums. I will look at LPs, 12-inch singles and 7-inch singles. Gatefold sleeves and original UK pressings make me smile. Played, well-loved copies are not a reason to leave them out.",
      "I collect other music for the same shelves: soul, jazz, indie, punk, reggae, and mixed boxes from a loft. A whole collection from a house, a house clearance, or records a parent left behind: tell me which it is. A good record is never turned away.",
      "[[/blog/selling-a-record-collection-near-bottesford|How a visit works]] is the note for the call itself. [[/blog/clearing-or-inheriting-records-near-bottesford|Clearing a house]] covers records you have inherited.",
      "## The form on this page",
      "Use the form if you do not want to open your own email app. Say Worksop, and say roughly what is there. Leave a phone number or an email. Ring [[tel:+447359456528|07359 456528]] if that is easier, or write to [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. No full list is needed, as I can come round and look. My card is also on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  spalding: {
    description:
      "Sell your vinyl records in Spalding. Steven Gee of Pink Moon Records buys the collection at your home, about 29.1 miles east of Bottesford. I will still come.",
    paragraphs: [
      "Spalding is in Lincolnshire, about 29.1 miles east of Bottesford in a straight line. Sleaford is also east, and closer to me. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. I buy record collections within about 50 miles of Bottesford. Spalding is a town I will come to.",
      "You do not bring the records to a shop. There is no shop. Pink Moon Records is just me, and this is not a business. I buy vinyl for my own shelves. I will come and view them at your home, and I would rather do that than have them posted to me.",
      "## Sleaford and Boston are the other towns this way",
      "There is already a page for [[/sell-vinyl-records/sleaford|selling vinyl records in Sleaford]]. [[/sell-vinyl-records/boston|Boston]] is further east. [[/sell-vinyl-records/stamford|Stamford]] is south-east of me, and closer than Spalding. If the house is in one of those, say so. If it is in Spalding, tell me so. If it is in a village around the town, name the village. I cover the surrounding villages as well.",
      "A few boxes that have sat unplayed are reason enough. The records may be in the loft, still on the shelves, or piled in a room that is being cleared. They may have come with the house, or with a parent or relative. Email me before they go to the tip. Any situation or quantity is always considered.",
      "## You do not have to know the years",
      "If the records belonged to someone else, you may not know the names, or which decade they come from. That is all right. Say there are boxes in Spalding and you would like me to see them. A few photos and the name of the place are plenty to start.",
      "What I hope to find is the same music I look for at home. Late 1960s and early 1970s rock, any type of it, on LP, 12-inch single or 7-inch single. I will look at plain, played copies. Soul, jazz, indie, punk and reggae are welcome, and so is a mixed collection from a house clearance. A good record is never turned away.",
      "I have written about [[/blog/clearing-or-inheriting-records-near-bottesford|clearing a house or records you have inherited]], and about [[/blog/selling-a-record-collection-near-bottesford|how a visit from Bottesford works]].",
      "## The form on this page",
      "A short note on the form is enough. Say the records are in Spalding. Leave a phone number, an email, or both. I am happy to take a call on [[tel:+447359456528|07359 456528]], or an email at [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. No full list is needed, as I can come round and look. My card is on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  boston: {
    description:
      "Sell your vinyl records in Boston, Lincolnshire. Steven Gee of Pink Moon Records buys the collection at your home, within 50 miles of Bottesford. I will come.",
    paragraphs: [
      "Boston is in Lincolnshire, about 32.5 miles east of Bottesford in a straight line. Sleaford is also east, and much closer to me. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. I buy record collections within about 50 miles of Bottesford, and Boston is inside that.",
      "I come to the house. There is no shop. Pink Moon Records is just me, and this is not a business. I buy vinyl for my own shelves. I would rather view your records where they are than have them posted to me.",
      "## Further east than Sleaford",
      "[[/sell-vinyl-records/sleaford|Sleaford]] is the Lincolnshire town closer to me on this side. [[/sell-vinyl-records/spalding|Spalding]] is also east, and a little nearer than Boston. [[/sell-vinyl-records/lincoln|Lincoln]] is north-east, not this far east. If the house is in Sleaford, Spalding, Lincoln, or Boston, tell me which. If you are in a village around Boston, name the village. I cover the surrounding villages as well.",
      "A few boxes that have not been played for years are reason enough to write. Leave the records together until I have looked. If you want to keep some, keep them and say so. You do not need a full list. A photo of the shelves, the boxes, or one sleeve on top will do. Email me before they go to the tip. Any situation or quantity is always considered.",
      "Rock from the 1960s and 1970s is what I have loved longest, any type of it. LPs, 12-inch singles, 7-inch singles and box sets. I will look at plain, played, well-loved copies, not only clean original UK pressings and gatefold sleeves. Soul, jazz, indie, punk and reggae are welcome, and so are mixed boxes from a house clearance or a collection you have inherited. A good record is never turned away.",
      "The note for a longer journey is [[/blog/a-few-records-or-further-away|a few records, or further away]]. [[/blog/clearing-or-inheriting-records-near-bottesford|Clearing a house, or records you have inherited]] is the one to read if the collection was never really yours. [[/blog/selling-a-record-collection-near-bottesford|How a visit works]] is the same from Boston as it is from the Vale.",
      "## The form on this page",
      "You can simply write that you want to sell vinyl records in Boston. The form on this page is the direct way. A call is fine too, on [[tel:+447359456528|07359 456528]], and so is an email to [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. Boston is enough, or the village if that is where the house is. Leave a phone number or an email so I can reply. No full list is needed, as I can come round and look. My card is on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
  chesterfield: {
    description:
      "Sell your vinyl records in Chesterfield. Steven Gee of Pink Moon Records buys the collection at your home, about 32.7 miles north-west of Bottesford. I come.",
    paragraphs: [
      "Chesterfield is in Derbyshire, about 32.7 miles north-west of Bottesford in a straight line. Mansfield is on the way, and closer to me. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. I buy record collections within about 50 miles of Bottesford. Chesterfield is inside that.",
      "There is no record shop to bring the collection to. Pink Moon Records is just me. This is not a business. I buy vinyl for my own shelves, and I come to you. I would rather view your records where they are than have them posted to me.",
      "## Mansfield and Worksop are closer",
      "[[/sell-vinyl-records/mansfield|Mansfield]] and [[/sell-vinyl-records/worksop|Worksop]] are both north-west of Bottesford, and both closer than Chesterfield. [[/sell-vinyl-records/derby|Derby]] is west, in the same county, and also closer to me. If the records are in one of those, say so. If they are in Chesterfield, or in a village around the town, name the place. I cover the surrounding villages as well.",
      "Write even if you have been waiting because the journey from the Vale feels awkward. A few records are worth a note. Say if this is a house being cleared, a move to somewhere smaller, or records a parent or relative left behind. You do not need a full list. Any situation or quantity is always considered. Email me before they go to the tip.",
      "## Played copies, and the whole shelf",
      "Please do not apologise for the condition. I will look at plain, played, well-loved copies. Original UK pressings and gatefold sleeves make me smile. Late 1960s and early 1970s rock is what I have loved longest, any type of it, on album, 12-inch or 7-inch single.",
      "Leave the collection together until I have looked. I will look at soul, jazz, indie, punk and reggae, not only the rock, and at a collection that fills a house. A good record is never turned away. If you want to keep a few for yourself, keep them and tell me.",
      "[[/blog/a-few-records-or-further-away|A few records, or a longer journey]] is the note for a house further off. [[/blog/selling-a-record-collection-near-bottesford|How a visit works]] covers the call itself. [[/blog/sell-a-record-collection-in-nottingham|Nottingham]] is the city between me and this side of Derbyshire.",
      "## The form on this page",
      "Start with the form. Say that you are in Chesterfield, and give me a rough idea of what is there, or say you can send a few photos by email. A phone number or an email address is enough. Ring [[tel:+447359456528|07359 456528]] if you would rather talk, or write to [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. No full list is needed, because I can come round and look. My card is on the Post Office notice board in the High Street, Bottesford.",
    ],
  },
  peterborough: {
    description:
      "Sell your vinyl records in Peterborough. Steven Gee of Pink Moon Records buys the collection at your home, about 34.6 miles south-east of Bottesford. I come.",
    paragraphs: [
      "Peterborough is in Cambridgeshire, about 34.6 miles south-east of Bottesford in a straight line. Stamford is also south-east, and closer to me. I am Steven Gee. I live in Bottesford, NG13, in the Vale of Belvoir. I buy record collections within about 50 miles of Bottesford. Peterborough is inside that.",
      "Pink Moon Records is just me. There is no shop, and this is not a business. I buy vinyl for my own shelves. If the records are in Peterborough, I will come and view them at your home. I would rather do that than have them posted to me.",
      "## Stamford is on the way",
      "[[/sell-vinyl-records/stamford|Stamford]] is the nearer town, still to the south-east. [[/sell-vinyl-records/spalding|Spalding]] is east of me, and [[/sell-vinyl-records/oakham|Oakham]] is more due south. If the records are in one of those, say so. If they are in Peterborough, or in a village around the city, name the place. I cover the surrounding villages as well.",
      "People wait when the house is this far from the Vale, because the journey feels awkward to ask for. Write anyway, and tell me what you have. A few boxes are still worth a note. Say how many, roughly, and whether this is a house being cleared, a move to somewhere smaller, or records you have inherited. You do not have to learn the names on the labels. Email me before they go to the tip. Any situation or quantity is always considered.",
      "## The same records I look for at home",
      "Late 1960s and early 1970s rock, any type of it, is still what I have loved longest. LPs, 12-inch singles, 7-inch singles and box sets, in their sleeves if you still have them. Original UK pressings and gatefold sleeves make me smile. Played, well-loved copies are welcome.",
      "Tell me about the whole collection. Soul, jazz, indie, punk, reggae, and mixed boxes from the loft all belong in the note. A collection that fills a house is welcome. A good record is never turned away.",
      "The note that covers a longer journey is [[/blog/a-few-records-or-further-away|a few records, or further away]]. [[/blog/vinyl-record-buyer-stamford|Stamford]] has its own longer page, if that is the nearer town. [[/blog/selling-a-record-collection-near-bottesford|How a visit works]] is the same whether I am in Bottesford or further south-east.",
      "## The form on this page",
      "Use the form and say Peterborough. A phone number or an email is enough, and a short description is enough. I am happy to take a phone call on [[tel:+447359456528|07359 456528]], or an email to [[mailto:diotima2003@yahoo.co.uk|diotima2003@yahoo.co.uk]]. No full list is needed, as I can come round and look. My card is also on the notice board at the Post Office in the High Street, Bottesford.",
    ],
  },
}

function wordCount(paragraphs: string[]) {
  const text = paragraphs
    .join(" ")
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/#/g, "")
  return text.split(/\s+/).filter(Boolean).length
}

const problems: string[] = []
for (const place of townPages()) {
  const slug = placeSlug(place)
  const article = townCopy[slug]
  if (!article) {
    problems.push(`missing copy for ${slug}`)
    continue
  }
  const count = wordCount(article.paragraphs)
  if (count < 300 || count > 450) problems.push(`${slug} is ${count} words`)
  const length = article.description.length
  if (length < 150 || length > 160) {
    problems.push(`${slug} description is ${length}: ${article.description}`)
  }
  placeTitle(place.name)
}
const known = new Set(townPages().map((place) => placeSlug(place)))
for (const slug of Object.keys(townCopy)) {
  if (!known.has(slug)) problems.push(`copy for unknown town ${slug}`)
}
if (problems.length) {
  throw new Error(`Town copy\n${problems.join("\n")}`)
}
