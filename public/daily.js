(() => {
  const figure = document.querySelector("#daily");
  if (!figure) return;
  const meditations = "https://lexundria.com/m_aur_med/";
  const letters = "https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_";
  const invictus = "https://poets.org/poem/invictus/print";
  // A blank note leaves the passage on its own.
  const quotes = [
    {
      text: "When you arise in the morning think of what a privilege it is to be alive, to think, to enjoy, to love.",
      author: "Attributed to Marcus Aurelius",
      note: "I’d like to get to a point where I don’t need something bad to happen to appreciate how good I have it.",
      context: "A similar line appears in Elbert Hubbard’s 1914 essay The New Thought. The wording hasn’t been traced to Marcus’s Meditations.",
      url: "https://wist.info/marcus-aureleus/25878/"
    },
    {
      text: "Don’t ruin the things you have by wanting what you don’t have, but realize that they too are things you once did wish for.",
      author: "Epicurus",
      note: "I think if you told me five years ago what an ordinary Tuesday looks like for me now, I’d be pretty happy about it.",
      context: "Vatican Sayings, 35. The collection takes its name from the library where the manuscript was found.",
      url: "https://monadnock.net/epicurus/vatican-sayings.html"
    },
    {
      text: "…who at the worst, if he fails, at least fails while daring greatly.",
      author: "Theodore Roosevelt",
      note: "There’s something really endearing about someone who’s willing to be seen trying really hard at something.",
      context: "In his 1910 speech Citizenship in a Republic, Roosevelt asks who deserves the credit, the critic or the person in the arena.",
      url: "https://www.theodoreroosevelt.org/content.aspx?club_id=991271&module_id=337502&page_id=22"
    },
    {
      text: "My head is bloody, but unbowed.",
      author: "William Ernest Henley",
      note: "You gotta have that dog in you.",
      context: "The last line of the second stanza of Invictus. Henley gives the forces of chance a very physical form in this verse.",
      url: invictus
    },
    {
      text: "If you have built castles in the air … Now put the foundations under them.",
      author: "Henry David Thoreau",
      note: "I’ve always been pretty good at the first part.",
      context: "Near the end of Walden, Thoreau looks back on his time at the pond. He thinks the air is exactly where castles should start.",
      url: "https://www.gutenberg.org/files/205/205-h/205-h.htm"
    },
    {
      text: "Begin at once to live, and count each separate day as a separate life.",
      author: "Seneca",
      context: "Letter 101 to Lucilius. A friend’s sudden death gets Seneca thinking about how far ahead we make plans.",
      url: letters + "101"
    },
    {
      text: "Come, my friends, ’Tis not too late to seek a newer world.",
      author: "Alfred, Lord Tennyson",
      note: "I have a soft spot for people who go back to school at 45 to study something they’ve always been curious about.",
      context: "In Ulysses, an ageing king calls his old crew together for one more voyage.",
      url: "https://poets.org/poem/ulysses"
    },
    {
      text: "Alexander the Macedonian and his groom by death were brought to the same state.",
      author: "Marcus Aurelius",
      note: "I wish he’d told us the groom’s name.",
      context: "Meditations 6.24. Marcus considers what became of Alexander the Great and the man who looked after his horses.",
      url: meditations + "6.24/lg"
    },
    {
      text: "Life is a gift, life is happiness, each minute could have been an eternity of happiness…",
      author: "Fyodor Dostoevsky",
      note: "He wrote this to his brother the day he was spared execution.",
      context: "On December 22, 1849, the prisoners were taken to the execution site before they were told their sentences had been commuted.",
      url: "https://api.pageplace.de/preview/DT0400.9781623562151_A29973892/preview-9781623562151_A29973892.pdf#page=13"
    },
    {
      text: "Do not act as if thou wert going to live ten thousand years. Death hangs over thee.",
      author: "Marcus Aurelius",
      context: "Meditations 4.17. Marcus ends this entry by reminding himself that he can still choose to be good today.",
      url: meditations + "4.17/lg"
    },
    {
      text: "How we spend our days is, of course, how we spend our lives.",
      author: "Annie Dillard",
      note: "It’s the ‘of course’ that gets me.",
      context: "In The Writing Life, Dillard is talking about the surprisingly consequential business of keeping a schedule.",
      url: "https://www.themarginalian.org/2013/06/07/annie-dillard-the-writing-life-1/"
    },
    {
      text: "I exist as I am, that is enough.",
      author: "Walt Whitman",
      context: "Song of Myself, section 20. Whitman goes on to imagine what it would mean if nobody else noticed him.",
      url: "https://www.gutenberg.org/files/1322/1322-h/1322-h.htm"
    },
    {
      text: "What are you afraid of losing, when nothing in the world belongs to you?",
      author: "Attributed to Marcus Aurelius",
      note: "I’m curious what I’d do differently tomorrow if I actually believed this.",
      context: "The wording is unverified. In a related passage in Meditations 2.14, Marcus asks how anyone can lose the past or future when neither belongs to them.",
      url: meditations + "2.14/lg"
    },
    {
      text: "Our doubts are traitors and make us lose the good we oft might win by fearing to attempt.",
      author: "William Shakespeare",
      note: "How many times have I decided someone was going to say no without ever giving them the chance to?",
      context: "Measure for Measure, act 1, scene 4. Lucio urges Isabella to ask Angelo to spare her brother.",
      url: "https://shakespeare.mit.edu/measure/measure.1.4.html"
    },
    {
      text: "No longer talk about the kind of man that a good man ought to be, but be such.",
      author: "Marcus Aurelius",
      context: "Meditations 10.16. This is the entire entry.",
      url: meditations + "10.16/lg"
    },
    {
      text: "Power concedes nothing without a demand. It never did and it never will.",
      author: "Frederick Douglass",
      context: "In an 1857 speech about emancipation, Douglass challenged those who wanted freedom but opposed the agitation required to win it.",
      url: "https://teachingamericanhistory.org/did-john-brown-fail/"
    },
    {
      text: "When you surround an army, leave an outlet free.",
      author: "Sun Tzu",
      note: "I’m much more willing to admit I’m wrong when the other person gives me a way to do it without looking like a complete idiot.",
      context: "The Art of War, chapter 7. An army with no way out has little reason to stop fighting.",
      url: "https://www.gutenberg.org/files/132/132-h/132-h.htm"
    },
    {
      text: "He who overcomes others is strong, but he who overcomes himself is mightier still.",
      author: "Laozi",
      context: "Tao Te Ching, chapter 33. The previous line compares knowing others with knowing yourself.",
      url: "https://en.wikisource.org/wiki/Page:The_Sayings_of_Lao_Tz%C5%AD_(Giles,_1904).djvu/46"
    },
    {
      text: "The first principle is that you must not fool yourself—and you are the easiest person to fool.",
      author: "Richard Feynman",
      note: "Doesn’t help that I find myself quite convincing.",
      context: "In Cargo Cult Science, his 1974 Caltech commencement address, Feynman asks scientists to share evidence that could undermine their own conclusions.",
      url: "https://calteches.library.caltech.edu/51/2/CargoCult.htm"
    },
    {
      text: "The person you are matters more than the place to which you go.",
      author: "Seneca",
      note: "I do think a little sunshine would help though.",
      context: "In Letter 28, Lucilius has travelled a long way and is puzzled to find that his troubles came along for the ride.",
      url: letters + "28"
    },
    {
      text: "If you do not work on an important problem, it’s unlikely you’ll do important work.",
      author: "Richard Hamming",
      note: "I’ve spent a lot more time thinking about how to get good at things than whether they’re worth getting good at.",
      context: "In You and Your Research, Hamming recalls asking colleagues at Bell Labs which problems mattered most in their field and why they weren’t working on them.",
      url: "https://www.cs.virginia.edu/~robins/YouAndYourResearch.pdf#page=5"
    },
    {
      text: "We suffer more often in imagination than in reality.",
      author: "Seneca",
      note: "Unfortunately, I like to be prepared.",
      context: "Letter 13, On Groundless Fears. Seneca asks a friend to hold off on suffering until the thing he fears actually happens.",
      url: "https://texts.stoameditation.com/read/moral-letters-vol-i/13/4"
    },
    {
      text: "What I must do is all that concerns me, not what the people think.",
      author: "Ralph Waldo Emerson",
      context: "In Self-Reliance, Emerson observes how easy it is to find people who believe they know your duties better than you do.",
      url: "https://emersoncentral.com/ebook/Self-Reliance.pdf#page=6"
    },
    {
      text: "Not everything that is faced can be changed, but nothing can be changed until it is faced.",
      author: "James Baldwin",
      context: "From Baldwin’s 1962 essay As Much Truth as One Can Bear. The Guardian quoted this passage when discussing its founders’ links to slavery.",
      url: "https://www.theguardian.com/news/commentisfree/2023/mar/28/how-our-founders-links-to-slavery-change-the-guardian-today"
    },
    {
      text: "Tell me, what is it you plan to do with your one wild and precious life?",
      author: "Mary Oliver",
      note: "Still figuring this one out. I hope I always am.",
      context: "The Summer Day ends with this question after Oliver spends much of the poem watching a grasshopper.",
      url: "https://www.loc.gov/programs/poetry-and-literature/poet-laureate/poet-laureate-projects/poetry-180/all-poems/item/poetry-180-133/the-summer-day/"
    },
    {
      text: "I am the master of my fate, I am the captain of my soul.",
      author: "William Ernest Henley",
      context: "The closing lines of Invictus. The title is Latin for unconquered.",
      url: invictus
    },
    {
      text: "I will not retreat a single inch — and I will be heard.",
      author: "William Lloyd Garrison",
      context: "Garrison announced his commitment to immediate abolition in the first issue of The Liberator in 1831. Wendell Phillips later quoted him in The Philosophy of the Abolition Movement.",
      url: "https://tile.loc.gov/storage-services/service/rbc/rbaapc/23400/23400.pdf#page=3"
    }
  ];

  const line = figure.querySelector("blockquote");
  const author = figure.querySelector(".quote-author");
  const thought = figure.querySelector(".thought");
  const stamp = figure.querySelector(".quote-date");
  // The clock already converted the Vancouver calendar date into a day number.
  const dateFormat = new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", timeZone: "UTC"
  });
  let label, restoreTimer;
  function restore() {
    clearTimeout(restoreTimer);
    stamp.textContent = label;
  }
  function reveal() {
    clearTimeout(restoreTimer);
    stamp.textContent = "REFRESHES AT MIDNIGHT";
    window.decodeText(stamp, 250);
    restoreTimer = setTimeout(restore, 3000);
  }
  stamp.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") reveal();
  });
  stamp.addEventListener("pointerleave", event => {
    if (event.pointerType === "mouse") restore();
  });
  stamp.addEventListener("focus", () => {
    if (stamp.matches(":focus-visible")) reveal();
  });
  stamp.addEventListener("blur", restore);
  stamp.addEventListener("click", reveal);

  let lastDay, observer;
  function render(day) {
    if (lastDay === day) return;
    lastDay = day;
    label = "DAILY QUOTE / " + dateFormat.format(day * 86400000).toUpperCase();
    stamp.setAttribute("aria-label", label + ". Refreshes at midnight Vancouver time.");
    restore();
    const offset = day - Date.UTC(2026, 11, 25) / 86400000;
    const quote = quotes[(offset % quotes.length + quotes.length) % quotes.length];
    line.textContent = quote.text;
    author.textContent = quote.author;
    thought.hidden = !quote.note;
    thought.textContent = quote.note || "";
    figure.hidden = false;
    if ("IntersectionObserver" in window) {
      observer?.disconnect();
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer.disconnect();
          window.decodeText(line, 540);
        }
      });
      observer.observe(line);
    }
  }
  document.addEventListener("vancouver-day", e => render(e.detail));
})();
