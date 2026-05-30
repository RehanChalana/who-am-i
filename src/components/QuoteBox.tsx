
import { FaQuoteLeft } from "react-icons/fa";

export default function QuoteBox() {

    let randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

    return (
        <div className="border-2 border-green-600 bg-black/60 font-mono font-semibold text-zinc-300 rounded-lg p-4 flex-1 min-w-[22rem]">
             <div className="text-green-600 mb-8">&gt; quote_of_the_day</div>
             <div className="flex gap-4 p-4">
                <div className="text-green-500 text-4xl"><FaQuoteLeft/></div>
                <div className="flex flex-col items-center">
                    <div className="text-xl py-8 px-4">{randomQuote["quote"]}</div>
                    <div className="text-green-600 text-xl">- {randomQuote["author"]}</div>
                </div>
               
             </div>
        </div>
    )
}

const quotes = [
  {
    "quote": "Talk is cheap. Show me the code.",
    "author": "Linus Torvalds"
  },
  {
    "quote": "Programs must be written for people to read, and only incidentally for machines to execute.",
    "author": "Harold Abelson"
  },
  {
    "quote": "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    "author": "Martin Fowler"
  },
  {
    "quote": "First, solve the problem. Then, write the code.",
    "author": "John Johnson"
  },
  {
    "quote": "Simplicity is prerequisite for reliability.",
    "author": "Edsger W. Dijkstra"
  },
  {
    "quote": "The science of today is the technology of tomorrow.",
    "author": "Edward Teller"
  },
  {
    "quote": "Science is a way of thinking much more than it is a body of knowledge.",
    "author": "Carl Sagan"
  },
  {
    "quote": "Some people don't like change, but you need to embrace change if the alternative is disaster.",
    "author": "Elon Musk"
  },
  {
    "quote": "Innovation distinguishes between a leader and a follower.",
    "author": "Steve Jobs"
  },
  {
    "quote": "Stay hungry, stay foolish.",
    "author": "Steve Jobs"
  },
  {
    "quote": "The important thing is not to stop questioning.",
    "author": "Albert Einstein"
  },
  {
    "quote": "Life would be tragic if it weren't funny.",
    "author": "Stephen Hawking"
  },
  {
    "quote": "Computers are incredibly fast, accurate, and stupid. Humans are incredibly slow, inaccurate, and brilliant.",
    "author": "Albert Einstein"
  },
  {
    "quote": "The function of good software is to make the complex appear simple.",
    "author": "Grady Booch"
  },
  {
    "quote": "Before software can be reusable it first has to be usable.",
    "author": "Ralph Johnson"
  },
  {
    "quote": "Code never lies, comments sometimes do.",
    "author": "Ron Jeffries"
  },
  {
    "quote": "The best way to predict the future is to invent it.",
    "author": "Alan Kay"
  },
  {
    "quote": "Measuring programming progress by lines of code is like measuring aircraft building progress by weight.",
    "author": "Bill Gates"
  },
  {
    "quote": "The computer was born to solve problems that did not exist before.",
    "author": "Bill Gates"
  },
  {
    "quote": "Knowledge is power.",
    "author": "Francis Bacon"
  },
  {
    "quote": "If debugging is the process of removing software bugs, then programming must be the process of putting them in.",
    "author": "Edsger W. Dijkstra"
  },
  {
    "quote": "Science knows no country, because knowledge belongs to humanity.",
    "author": "Louis Pasteur"
  },
  {
    "quote": "Research is what I'm doing when I don't know what I'm doing.",
    "author": "Wernher von Braun"
  },
  {
    "quote": "Software is a great combination between artistry and engineering.",
    "author": "Bill Gates"
  },
  {
    "quote": "The good thing about science is that it's true whether or not you believe in it.",
    "author": "Neil deGrasse Tyson"
  },
  {
    "quote": "One machine can do the work of fifty ordinary men. No machine can do the work of one extraordinary man.",
    "author": "Elbert Hubbard"
  },
  {
    "quote": "Controlling complexity is the essence of computer programming.",
    "author": "Brian Kernighan"
  },
  {
    "quote": "The most damaging phrase in the language is: We've always done it this way.",
    "author": "Grace Hopper"
  },
  {
    "quote": "A computer once beat me at chess, but it was no match for me at kick boxing.",
    "author": "Emo Philips"
  },
  {
    "quote": "Computers are useless. They can only give you answers.",
    "author": "Pablo Picasso"
  },
  {
    "quote": "The advance of technology is based on making it fit in so that you don't really even notice it.",
    "author": "Bill Gates"
  },
  {
    "quote": "It has become appallingly obvious that our technology has exceeded our humanity.",
    "author": "Albert Einstein"
  },
  {
    "quote": "Artificial intelligence is the new electricity.",
    "author": "Andrew Ng"
  },
  {
    "quote": "The greatest enemy of knowledge is not ignorance, it is the illusion of knowledge.",
    "author": "Stephen Hawking"
  },
  {
    "quote": "The Internet? Is that thing still around?",
    "author": "Homer Simpson"
  },
  {
    "quote": "Science is organized knowledge. Wisdom is organized life.",
    "author": "Immanuel Kant"
  },
  {
    "quote": "Technology is best when it brings people together.",
    "author": "Matt Mullenweg"
  },
  {
    "quote": "Machine intelligence is the last invention that humanity will ever need to make.",
    "author": "Nick Bostrom"
  },
  {
    "quote": "Learning never exhausts the mind.",
    "author": "Leonardo da Vinci"
  },
  {
    "quote": "The true sign of intelligence is not knowledge but imagination.",
    "author": "Albert Einstein"
  },
  {
    "quote": "Sometimes it pays to stay in bed on Monday, rather than spending the rest of the week debugging Monday’s code.",
    "author": "Dan Salomon"
  },
  {
    "quote": "Technology like art is a soaring exercise of the human imagination.",
    "author": "Daniel Bell"
  },
  {
    "quote": "Computing is not about computers anymore. It is about living.",
    "author": "Nicholas Negroponte"
  },
  {
    "quote": "The more I study science, the more I believe in God.",
    "author": "Isaac Newton"
  },
  {
    "quote": "Science and everyday life cannot and should not be separated.",
    "author": "Rosalind Franklin"
  },
  {
    "quote": "An algorithm must be seen to be believed.",
    "author": "Donald Knuth"
  },
  {
    "quote": "Premature optimization is the root of all evil.",
    "author": "Donald Knuth"
  },
  {
    "quote": "The greatest shortcoming of the human race is our inability to understand the exponential function.",
    "author": "Albert Bartlett"
  },
  {
    "quote": "Science is magic that works.",
    "author": "Kurt Vonnegut"
  },
  {
    "quote": "Everything should be made as simple as possible, but not simpler.",
    "author": "Albert Einstein"
  }
];

