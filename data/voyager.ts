// Facts for the /voyager page. Every figure here was taken from the NASA page
// named in `sourceIds` (fetched December 2026). Do not add a number from memory.

export interface VoyagerSource {
  id: string
  title: string
  url: string
}

export interface VoyagerSection {
  number: string
  title: string
  figure: { value: string; label: string }
  body: string[]
  sourceIds: string[]
  image?: { src: string; alt: string; width: number; height: number }
}

export const asOf = "December 2026"

export const sources: VoyagerSource[] = [
  { id: "voyager-1", title: "Voyager 1", url: "https://science.nasa.gov/mission/voyager/voyager-1/" },
  {
    id: "where",
    title: "Where Are Voyager 1 and Voyager 2 Now?",
    url: "https://science.nasa.gov/mission/voyager/where-are-voyager-1-and-voyager-2-now/",
  },
  { id: "fact-sheet", title: "Voyager Fact Sheet", url: "https://science.nasa.gov/mission/voyager/fact-sheet/" },
  {
    id: "interstellar",
    title: "Voyager Interstellar Mission",
    url: "https://science.nasa.gov/mission/voyager/interstellar-mission/",
  },
  { id: "spacecraft", title: "Voyager Spacecraft", url: "https://science.nasa.gov/mission/voyager/spacecraft/" },
  {
    id: "faq",
    title: "Voyager Frequently Asked Questions",
    url: "https://science.nasa.gov/mission/voyager/frequently-asked-questions/",
  },
  {
    id: "record-contents",
    title: "Golden Record Contents",
    url: "https://science.nasa.gov/mission/voyager/golden-record-contents/",
  },
  {
    id: "record-overview",
    title: "Voyager Golden Record Overview",
    url: "https://science.nasa.gov/mission/voyager/voyager-golden-record-overview/",
  },
  {
    id: "record-cover",
    title: "The Golden Record Cover",
    url: "https://science.nasa.gov/mission/voyager/golden-record-cover/",
  },
  {
    id: "pale-blue-dot",
    title: "Voyager 1's Pale Blue Dot",
    url: "https://science.nasa.gov/mission/voyager/voyager-1s-pale-blue-dot/",
  },
]

export const sections: VoyagerSection[] = [
  {
    number: "01",
    title: "The mission",
    figure: { value: "Sept. 5, 1977", label: "launch" },
    body: [
      "Voyager 1 was funded to do one thing: fly past Jupiter and Saturn. It reached Jupiter on March 5, 1979, passing 280,000 km from the planet, and Saturn on Nov. 12, 1980, at about 126,000 km.",
      "Then it kept going. On Aug. 25, 2012 it became the first human-made object to enter interstellar space, and more than 49 years after launch it is still collecting data.",
    ],
    sourceIds: ["voyager-1", "fact-sheet", "interstellar"],
  },
  {
    number: "02",
    title: "Where it is now",
    figure: { value: "1 light-day", label: "from Earth" },
    body: [
      "On Nov. 18, 2026, Voyager 1 reached 25.902 billion km (16.094 billion miles) from Earth. That is the distance light travels in 24 hours.",
      "No spacecraft has gone farther. A command sent from Earth at the speed of light now takes a full day to arrive.",
    ],
    sourceIds: ["where", "voyager-1"],
  },
  {
    number: "03",
    title: "The Golden Record",
    figure: { value: "115 images", label: "on a 12-inch gold-plated copper disk" },
    body: [
      "Each Voyager carries a phonograph record meant for whoever finds it. A committee chaired by Carl Sagan chose 115 images, natural sounds such as surf, wind, thunder, birds and whales, music from different cultures and eras, and spoken greetings in 55 languages.",
      "The record travels in an aluminum jacket with a cartridge and a needle. The cover is engraved with diagrams showing how to play it, and a pulsar map showing where it came from.",
    ],
    sourceIds: ["record-contents", "record-overview", "record-cover"],
    image: {
      src: "/images/voyager/golden-record-cover.jpg",
      alt: "The gold cover of the Voyager Golden Record, engraved with playing instructions and a pulsar map",
      width: 1600,
      height: 1600,
    },
  },
  {
    number: "04",
    title: "The machine",
    figure: { value: "8,000", label: "instructions per second" },
    body: [
      "That is what Voyager's computers process. A modern smartphone manages more than 14 billion.",
      "The spacecraft weighed 815 kg at launch. It talks to Earth through a 3.7-meter dish at 160 bits per second, powered by three plutonium generators that put out about 4 watts less every year.",
      "To stretch that power, instruments have been switched off one by one. Of 11 original science experiments, NASA lists three as still active.",
    ],
    sourceIds: ["faq", "spacecraft", "fact-sheet"],
  },
  {
    number: "05",
    title: "Pale Blue Dot",
    figure: { value: "6 billion km", label: "from the Sun, Feb. 14, 1990" },
    body: [
      "As Voyager 1 sped out of the solar system, mission managers commanded it to look back toward home one final time. It took a series of 60 images that became the first family portrait of the solar system.",
      "In one of them Earth is a single point of light in a sunbeam. Afterward the cameras were turned off for good, to save power and memory for the instruments that would measure interstellar space.",
    ],
    sourceIds: ["pale-blue-dot", "faq"],
    image: {
      src: "/images/voyager/pale-blue-dot.jpg",
      alt: "The Pale Blue Dot: Earth as a tiny point of light inside a band of scattered sunlight",
      width: 1600,
      height: 1583,
    },
  },
  {
    number: "06",
    title: "What comes next",
    figure: { value: "40,272 AD", label: "closest pass to another star" },
    body: [
      "With power falling every year, NASA expects the Voyagers could stay within range of the Deep Space Network through about 2036, depending on how much power is left to transmit a signal.",
      "After that Voyager 1 keeps coasting. It will take about 300 years to reach the inner edge of the Oort Cloud and possibly about 30,000 years to fly beyond it. In the year 40,272 it will come within 1.7 light-years of a star in Ursa Minor called AC+79 3888.",
    ],
    sourceIds: ["faq"],
  },
]
