import { FaQuoteLeft } from "react-icons/fa";

export default function QuoteBox() {

    let randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

    return (
        <div className="border-2 border-green-600 bg-black/60 font-mono font-semibold text-zinc-300 rounded-lg p-4 min-w-0 flex flex-col h-full">
             <div className="text-green-600 mb-2 text-sm lg:text-base">&gt; quote_of_the_day</div>
             <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-8 py-4">
                <div className="flex items-start gap-3 sm:gap-5">
                    <div className="text-green-500 text-3xl sm:text-4xl lg:text-5xl shrink-0 mt-1"><FaQuoteLeft/></div>
                    <div className="flex flex-col min-w-0">
                        <div className="text-base sm:text-lg lg:text-2xl leading-relaxed">{randomQuote["quote"]}</div>
                    </div>
                </div>
                <div className="text-green-600 text-sm sm:text-base lg:text-lg mt-4 self-end pr-4">- {randomQuote["author"]}</div>
             </div>
        </div>
    )
}

const quotes = [
  {
    "quote": "Programs must be written for people to read, and only incidentally for machines to execute. The craft of programming lies in making the complex comprehensible.",
    "author": "Harold Abelson"
  },
  {
    "quote": "Any fool can write code that a computer can understand. Good programmers write code that humans can understand. The real challenge is bridging the gap between machine logic and human reasoning.",
    "author": "Martin Fowler"
  },
  {
    "quote": "Computers are incredibly fast, accurate, and stupid. Humans are incredibly slow, inaccurate, and brilliant. Together they are powerful beyond imagination.",
    "author": "Albert Einstein"
  },
  {
    "quote": "If debugging is the process of removing software bugs, then programming must be the process of putting them in. The entire discipline exists in this beautiful contradiction.",
    "author": "Edsger W. Dijkstra"
  },
  {
    "quote": "Measuring programming progress by lines of code is like measuring aircraft building progress by weight. What matters is not the volume of work, but the elegance of the solution.",
    "author": "Bill Gates"
  },
  {
    "quote": "One machine can do the work of fifty ordinary men, but no machine can do the work of one extraordinary man. Creativity remains the last frontier that silicon cannot conquer.",
    "author": "Elbert Hubbard"
  },
  {
    "quote": "The most damaging phrase in the language is: We've always done it this way. Progress in science and engineering demands that we constantly question our assumptions.",
    "author": "Grace Hopper"
  },
  {
    "quote": "Sometimes it pays to stay in bed on Monday, rather than spending the rest of the week debugging Monday's code. Knowing when not to write code is as important as knowing how.",
    "author": "Dan Salomon"
  },
  {
    "quote": "Science is a way of thinking much more than it is a body of knowledge. It teaches us to question everything, test our assumptions, and embrace uncertainty as a path to understanding.",
    "author": "Carl Sagan"
  },
  {
    "quote": "The good thing about science is that it's true whether or not you believe in it. The universe doesn't care about our opinions, only about evidence and reproducible results.",
    "author": "Neil deGrasse Tyson"
  },
  {
    "quote": "We are stuck with technology when what we really want is just stuff that works. The gap between what we build and what we need is where all the interesting engineering happens.",
    "author": "Douglas Adams"
  },
  {
    "quote": "The universe is under no obligation to make sense to you. But the beauty of physics is that we keep trying anyway, and occasionally the equations reveal something breathtaking.",
    "author": "Neil deGrasse Tyson"
  },
  {
    "quote": "In science, there are no shortcuts to truth. Every theory must be tested, every assumption challenged, and every result reproduced before we can claim to understand anything at all.",
    "author": "Richard Feynman"
  },
  {
    "quote": "The saddest aspect of life right now is that science gathers knowledge faster than society gathers wisdom. We build tools of immense power without fully understanding their consequences.",
    "author": "Isaac Asimov"
  },
  {
    "quote": "Not only is the universe stranger than we think, it is stranger than we can think. Every discovery in physics opens ten new questions we never thought to ask.",
    "author": "Werner Heisenberg"
  },
  {
    "quote": "The function of good software is to make the complex appear simple. Behind every intuitive interface lies layers of carefully orchestrated abstraction and engineering discipline.",
    "author": "Grady Booch"
  },
  {
    "quote": "Controlling complexity is the essence of computer programming. The systems we build are limited not by what machines can compute, but by what human minds can comprehend.",
    "author": "Brian Kernighan"
  },
  {
    "quote": "The greatest enemy of knowledge is not ignorance, it is the illusion of knowledge. In both science and software, the most dangerous bugs are the ones you think you've already fixed.",
    "author": "Stephen Hawking"
  },
  {
    "quote": "Somewhere, something incredible is waiting to be known. The intersection of curiosity and computation is where the next great discoveries will emerge.",
    "author": "Carl Sagan"
  },
  {
    "quote": "The advance of technology is based on making it fit in so that you don't really even notice it, so it's part of everyday life. The best engineering is invisible engineering.",
    "author": "Bill Gates"
  },
  {
    "quote": "The important thing in science is not so much to obtain new facts as to discover new ways of thinking about them. A shift in perspective is worth eighty IQ points.",
    "author": "William Lawrence Bragg"
  },
  {
    "quote": "Any sufficiently advanced technology is indistinguishable from magic. The role of the engineer is to be the magician who understands the trick behind the illusion.",
    "author": "Arthur C. Clarke"
  },
  {
    "quote": "Software is a great combination between artistry and engineering. When you finally get a piece of software that works elegantly, it feels like a mathematical proof come to life.",
    "author": "Bill Gates"
  },
  {
    "quote": "The purpose of computing is insight, not numbers. We build machines not to crunch data faster, but to help us see patterns that the human eye alone could never detect.",
    "author": "Richard Hamming"
  },
];
