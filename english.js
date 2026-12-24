// JSONPlaceholder's posts and comments are filler Latin.
// This file holds English text to show in their place.

// One group for each photo in the images folder, in the same order.
// Each post is [title, text].
const ENGLISH_POSTS = [
  // photo-1: laptop, notebook and coffee
  [
    ["Plan your day before you open your laptop", "Once the screen is on, everything wants your attention. Take five minutes with a pen first.\nWrite down the one thing that must get done today, then two smaller things. Now open the laptop and start with the first one."],
    ["Why I still take notes by hand", "Typing is faster, but writing makes me choose what matters. I can't copy every word, so I have to understand it first."],
    ["A simple way to beat distractions", "Put your phone in another room for twenty-five minutes. Work on one task until the time is up, then take a real break."],
    ["Small habits that make work easier", "Close the tabs you don't need. Name your files properly. Write tomorrow's first task before you stop today.\nNone of these takes more than a minute, and together they save you from a messy morning."],
    ["Your first draft is allowed to be bad", "A bad page can be fixed. An empty page can't. Get the idea down, then make it better."],
    ["How to finish what you start", "Make the project smaller. Decide what finished looks like before you begin, and leave the extra ideas on a list for later."],
  ],
  // photo-2: coffee shop table
  [
    ["The case for working in a coffee shop", "A little noise helps some people focus. Everyone around you is busy, so you feel like being busy too."],
    ["Two cups and a long conversation", "The best talks rarely have a plan. You sit down for ten minutes, and an hour later the coffee is cold and nobody has noticed."],
    ["How to choose a good spot to study", "Look for a table near a wall, a socket within reach and light from the side.\nVisit once at the time you plan to study. A quiet place at ten in the morning can be packed by noon."],
    ["Good ideas come when you slow down", "Leave some space in your day with nothing in it. That's usually when the answer you were chasing turns up."],
    ["Put the phone face down", "It's a small thing, but the person across the table will notice. So will you."],
    ["What makes a place feel welcoming", "Warm light, comfortable chairs and someone who remembers your order. It has very little to do with money."],
  ],
  // photo-3: misty valley and river
  [
    ["A quiet morning in the valley", "The mist sat low over the grass, and the only sound was the river. I stayed far longer than I planned to."],
    ["What a river can teach you about patience", "A river doesn't fight the rock in front of it. It goes around, and keeps going, and after enough years the rock is the one that has changed."],
    ["Getting outside when life gets busy", "You don't need a whole weekend. Half an hour under some trees can be enough to clear your head."],
    ["Why misty days make great photos", "Mist hides the messy background and turns hills into soft layers. Go early, because it often clears once the sun gets warm."],
    ["Packing light for a day walk", "Water, something to eat, a rain jacket and a charged phone. Add a small first aid kit and tell someone where you're going.\nEverything else is extra weight, and you'll feel it by the second hill."],
    ["The best view had no signal", "For one afternoon nobody could reach me. The world carried on perfectly well."],
  ],
  // photo-4: open book
  [
    ["How to start reading again", "Pick a short book you actually want to read, not one you think you should. Read five pages a night. That's all."],
    ["It's fine to stop reading a book you don't like", "Give it fifty pages. If you're still bored, put it down. There are too many good books waiting."],
    ["Old books and the smell of paper", "There's something about a book that other people have read before you. A folded corner or a pencil mark tells its own small story."],
    ["Reading is slower than scrolling, and that's the point", "A book asks you to stay with one idea for a while. It feels hard at first because we're out of practice.\nAfter a week or two, your attention starts coming back, and other things get easier as well."],
    ["Three questions to ask after every book", "What was it really about? What do I disagree with? What will I do differently now?"],
    ["Keep a list of what you read", "Write the title, the date and one sentence. In a year you'll be surprised by how much is there."],
  ],
  // photo-5: white houses by the sea
  [
    ["White walls and a blue sea", "The houses climb the hill like steps, each one looking over the roof of the next. By noon it's almost too bright to look at."],
    ["Get lost in a small town on purpose", "Put the map away for an hour. Turn left when you feel like it. The best corners are never on the main street."],
    ["How to plan a trip without stress", "Choose one thing to do each day and leave the rest open. Book your first night, know how to get there from the airport, and keep copies of your documents.\nA full schedule looks good on paper, but it leaves no room for the surprises you'll remember."],
    ["Eat where the locals eat", "Walk a few streets away from the famous view. Look for a short menu and full tables."],
    ["Travel slowly", "Three days in one place will teach you more than three places in three days."],
    ["What I bring home from every trip", "Not souvenirs. I bring one recipe, one new word and one photo worth printing."],
  ],
  // photo-6: writing in a notebook
  [
    ["Write every day, even if it's one line", "One line is easy to do on a bad day, and that keeps the habit alive for the good ones."],
    ["How to take better meeting notes", "Don't write everything. Write what was decided, who is doing it and when it's due."],
    ["Turn a messy idea into a clear plan", "Write the idea at the top of a page. Under it, list everything that has to happen, in any order.\nNow number the list. Cross out what you can live without. What's left is your plan, and the first number is where you begin."],
    ["Good writing is mostly deleting", "Read each sentence and ask what would be lost without it. If the answer is nothing, take it out."],
    ["Questions to ask before you say yes", "Do I have the time? Do I want to do it? What will I have to drop?"],
    ["The notebook I always carry", "It's small, cheap and full of half-finished thoughts. That's exactly why it works. A beautiful one would scare me."],
  ],
  // photo-7: path through a park
  [
    ["Take the long way home", "It's ten minutes more. You'll see things you've passed a hundred times and never noticed."],
    ["Why walking helps you think", "Your body is busy with something easy, so your mind is free to wander. Take the problem with you and leave the headphones at home."],
    ["You don't need to see the whole path", "You only need to see the next few steps. The rest shows up when you get there."],
    ["A beginner's guide to walking every day", "Start with ten minutes at the same time each day. Tie it to something you already do, like lunch.\nWear shoes that don't hurt. When ten minutes feels easy, add five more. Missing a day is fine, so just go again tomorrow."],
    ["Spring in the park", "The trees flowered all at once this week. By next week the petals will be on the ground, so go now."],
    ["Walk with someone you miss", "It's easier to talk side by side than face to face. Call them and pick a park."],
  ],
  // photo-8: record player
  [
    ["Why people still buy records", "You have to choose an album, put it on and stay nearby to turn it over. It makes listening feel like something you do, not something in the background."],
    ["Listen to a whole album in order", "Someone spent a lot of time deciding which song comes next. Give it one evening without skipping."],
    ["Music for getting things done", "Songs with words can get in the way when you're writing or reading. Try something without lyrics, keep it low, and use the same playlist each time.\nAfter a while, the first song becomes a signal that it's time to work."],
    ["Ask someone for their favourite song", "It's an easy way to learn something real about a person, and you might find your next favourite too."],
    ["How to look after your records", "Hold them by the edges, keep them standing up, and store them away from heat. Dust them before you play them."],
    ["The song that takes you back", "Three seconds in, and you're in your old bedroom again. Nothing else travels that fast."],
  ],
  // photo-9: city street
  [
    ["The city before everyone wakes up", "At six in the morning the street belongs to the delivery drivers and the pigeons. It feels like a different place."],
    ["Look up when you walk", "Shops change every year, but the floors above them hardly change at all. That's where the old city is still hiding."],
    ["How to feel at home in a new city", "Find one café, one park and one shop, and keep going back. Learn the name of someone in each.\nA big city stays big, but your part of it gets small very quickly."],
    ["Every street has a story", "Ask the person who has run the corner shop for twenty years. They'll know most of it."],
    ["Saving money in a big city", "Walk when you can, cook on Sundays and check what's free this week. Museums, parks and markets cost less than you'd expect."],
    ["Rush hour, from the pavement", "Everyone is late for something. Stand still for a minute and it starts to look like a dance."],
  ],
  // photo-10: everyday items laid out
  [
    ["What's in my bag", "Headphones, a notebook, a pen, glasses and a wallet that's thinner than it used to be. If I haven't used something in a month, it stays home."],
    ["Own fewer things and like them more", "Before you buy, wait a week. If you still think about it, get a good one and look after it."],
    ["Buy it once", "A cheap thing you replace three times isn't cheap. Check the stitching, read the worst reviews first and find out if it can be repaired.\nYou won't always be able to afford the best one, and that's fine. Just know what you're trading."],
    ["A tidy desk in ten minutes", "Take everything off. Wipe the desk. Put back only what you used today. Find a drawer for the rest."],
    ["The watch that was my grandfather's", "It runs four minutes slow, and I've never fixed it. I like that it keeps its own time."],
    ["Pack the night before", "Morning you is in a hurry and forgets things. Evening you has time to look for the keys."],
  ],
  // photo-11: forest stream
  [
    ["Follow the sound of water", "We heard the stream long before we saw it. The trail bent twice, the trees opened, and there it was."],
    ["How to leave a forest as you found it", "Take your rubbish home, stay on the trail and leave the flowers where they are. If you move a rock, put it back."],
    ["A hundred shades of green", "You think of a forest as one colour until you stand still in it. Then you start counting."],
    ["Rest is part of the walk", "Sit on the log. Eat the snack. Watch the water for a while.\nNobody is timing you, and the top of the hill will still be there in ten minutes. You'll enjoy it more if you aren't worn out when you arrive."],
    ["After the rain", "The stream is louder, the leaves are brighter and the rocks are slippery. Go carefully, but do go."],
  ],
  // photo-12: city bridge at night
  [
    ["City lights from across the water", "Up close the city is noise. From the other side of the river it's only light."],
    ["How to take better photos at night", "Rest your phone or camera on something solid. Use the timer so you don't shake it when you press the button. Then try again, because the second one is usually better."],
    ["Why bridges matter", "A bridge changes both sides. People who lived a mile apart become neighbours, and a long journey becomes a short walk.\nIt's easy to forget that somebody once looked at all that water and decided it could be crossed."],
    ["Walking home after dark", "Stay on well-lit streets, keep one ear free and let someone know you're on your way."],
    ["Black and white tells the truth", "Take the colour out of a photo and you notice the shapes, the light and the faces instead."],
  ],
  // photo-13: people on a mountain peak
  [
    ["The view from the top is better with friends", "We argued about the route, shared one bar of chocolate and took forty photos. I'd do it again tomorrow."],
    ["One step at a time really works", "Halfway up, the top looks impossible. So don't look at it. Look at the next rock, get there, and pick another."],
    ["What climbing taught me about teamwork", "The group moves at the speed of the slowest person, and that isn't a problem to solve. It's how everyone gets there.\nCheck on each other, share the load, and say when you're tired. The people who speak up early are the ones who keep the team safe."],
    ["Start before you feel ready", "You'll learn more on the first small hill than from a month of reading about mountains."],
    ["Know when to turn back", "The weather doesn't care about your plans. Going home safe and trying again is never a failure."],
  ],
  // photo-14: desk seen from above
  [
    ["Set up a desk you enjoy using", "Raise the screen to eye level, keep water close and let in some daylight. The rest is decoration."],
    ["Learn to code by building something small", "Tutorials feel like progress, but you only find the gaps when you build alone. Make something tiny that you'd use yourself.\nIt will break. Read the error slowly, search for it, and fix one thing at a time. That's not you doing it wrong. That's the job."],
    ["Write down how you fixed it", "You'll meet the same bug in six months. Leave a note for the person you'll be by then."],
    ["Take breaks before you need them", "Every hour, stand up and look at something far away. Your eyes and your back will thank you."],
    ["Coffee is not a plan", "It helps for an hour. Sleep helps all day."],
  ],
  // photo-15: pebble beach
  [
    ["The beach in winter", "No umbrellas, no music, no queue for ice cream. Just stones, cold air and a lot of sky."],
    ["Finding the perfect skipping stone", "Flat, smooth and about the size of your palm. Throw it low and give it a spin."],
    ["Let your mind go quiet", "Sit by the water and listen to ten waves. Count them if it helps. You don't have to do anything else."],
    ["Help keep the beach clean", "Bring a bag and fill it on the way back to the car. Ten minutes is enough to make a real difference to one small stretch of sand.\nIf a few friends come along, it turns into a good afternoon as well."],
    ["Driftwood", "Each piece was a tree somewhere else. I like wondering how far it travelled to get here."],
  ],
  // photo-16: sunset over the sea
  [
    ["Watch the sunset without a camera", "Take one photo, then put the phone away. The colours are better than the picture anyway."],
    ["What fishing is really about", "Most of it is standing still and waiting. If you catch something, that's a bonus."],
    ["End the day on purpose", "Stop work at a time you chose, not when you run out of energy. Write tomorrow's first task, close the laptop and go outside.\nA clear ending makes it easier to rest, and easier to begin again."],
    ["Three good things", "Before bed, name three good things from today. Small ones count. Lunch counts."],
    ["The wave you didn't see coming", "Some days knock you over. Stand up, shake the sand off and have another go."],
  ],
  // photo-17: snowy mountains
  [
    ["Above the clouds", "The air is thin, the snow is loud under your boots, and everything you were worried about is a very long way down."],
    ["How to dress for the cold", "Wear thin layers instead of one thick one. Start with something that keeps sweat off your skin, add something warm, and finish with something that stops the wind.\nPut your hat on before you feel cold, and carry spare gloves. Wet gloves are worse than none."],
    ["Big mountains, small problems", "It's hard to stay annoyed about an email when you're looking at something that old."],
    ["Silence after snow", "Fresh snow swallows sound. For a few minutes the whole valley holds its breath."],
    ["Training for your first big hike", "Walk often, add hills and practise with the bag you'll carry. Break in your boots early. Your feet will remember if you don't."],
  ],
  // photo-18: lighthouse
  [
    ["The old lighthouse on the hill", "It hasn't guided a ship in years, but people still walk up to it. Some places keep their purpose by changing it."],
    ["Be someone people can count on", "Do what you said you'd do. If you can't, say so early. That's most of it."],
    ["Storms pass", "Not as fast as we'd like, but they do. Keep the lights on and wait it out."],
    ["Why I love old buildings", "They were built by hand, repaired by strangers and used by thousands of people who never met.\nWhen you put your hand on the wall, you're touching the same stone they did. No photo gives you that."],
    ["Doing a quiet job well", "Nobody clapped for the lighthouse keeper. The ships just got home."],
  ],
];

// Shown in place of the Latin comments. Each one is [title, text].
const ENGLISH_COMMENTS = [
  ["I needed this today", "I've been putting this off for weeks. Reading this was the push I needed, so thank you."],
  ["Nicely put", "Short and clear. I sent it to a friend who has been saying the same thing for years."],
  ["I'm not sure I agree", "It's a good point, but I don't think it works for everyone. I'd like to hear the other side too."],
  ["Trying this tomorrow", "It sounds simple enough to actually do. I'll come back and tell you how it went."],
  ["That photo is beautiful", "The picture made me click and the writing made me stay."],
  ["This made me smile", "It reminded me of something my mum used to say. She was right as well."],
  ["One thing to add", "Give it a few weeks before you decide. The first few days are always the hardest."],
  ["Please write more like this", "I like that it gets to the point. Will there be a second part?"],
  ["Saved for later", "I'm keeping this one. I know I'll want to read it again."],
  ["So true", "I learned this the hard way last year. I wish I'd read it back then."],
  ["A question for you", "How did you get started with this? I'd love to know what the first step looked like."],
  ["It worked for me", "I've done something like this for a while now, and it really does make a difference."],
  ["Lovely read", "I read it with my morning coffee, and it was the perfect length."],
];

// Swaps a post's Latin for English. Everything else from the API stays the same.
function postInEnglish(post) {
  const group = ENGLISH_POSTS[(post.id - 1) % ENGLISH_POSTS.length];
  const [title, body] = group[Math.floor((post.id - 1) / ENGLISH_POSTS.length)];
  return { ...post, title, body };
}

function commentInEnglish(comment) {
  const [name, body] = ENGLISH_COMMENTS[(comment.id - 1) % ENGLISH_COMMENTS.length];
  return { ...comment, name, body };
}
