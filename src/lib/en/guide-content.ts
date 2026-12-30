import type { ContentSection, FaqItem } from "@/lib/types";

// English version of src/lib/guide-content.ts.
export const guide: { sections: ContentSection[]; checklist: string[]; faqs: FaqItem[] } = {
  sections: [
    {
      title: "Start with what you will do with the images",
      paragraphs: [
        "The best question is not how many photos you get, but what they are for. A press release needs one strong image on the day itself. A campaign for the next edition needs full rooms and enthusiastic faces. A website needs landscape images, social media needs vertical ones.",
        "Write down three goals in advance and share them with the photographer or videographer. They guide the whole day, from the shot list to the final selection.",
      ],
    },
    {
      title: "Photo, video or both",
      items: [
        {
          title: "Photo only",
          text: "Enough for your event report, press, LinkedIn and archive. Delivered quickly and usable everywhere.",
        },
        {
          title: "Video only",
          text: "Useful when you want to convey atmosphere or tell a story, for example with an aftermovie or reels.",
        },
        {
          title: "Both",
          text: "Then book two people. Anyone who photographs and films at the same time will always miss one of the two at a key moment.",
        },
        {
          title: "Add an FPV drone",
          text: "Strong as an opening, or to show a venue in one shot. Always ask about certificates and what is allowed at your venue.",
        },
      ],
    },
    {
      title: "How many people do you need",
      paragraphs: [
        "Do not count the guests, count the things that happen at the same time. One room with a continuous programme is fine with one photographer. If three rooms run side by side, or there is a show floor and a stage programme, one person will by definition miss something.",
        "At a trade show, allow for walking time between halls as well. And on long days, plan a changeover or a break, because nobody gets sharper after ten hours.",
      ],
    },
    {
      title: "Seven questions to ask in advance",
      items: [
        {
          title: "Can I see a complete album?",
          text: "A portfolio shows the best twenty photos of a year. A full album shows what you will actually get.",
        },
        {
          title: "Have you worked in similar light?",
          text: "A dark conference room, coloured stage lighting and a play centre each call for different experience.",
        },
        {
          title: "When will I get the first images?",
          text: "If you want to post the same day, put that in writing. Also ask when the full album and the video will follow.",
        },
        {
          title: "Who will be there on the day?",
          text: "With an agency, that is not always the person you speak to on the phone. Ask who your point of contact on site is.",
        },
        {
          title: "Where may I use the images?",
          text: "Have it put in writing whether sponsors, speakers and exhibitors may use the photos too, and whether advertising is allowed.",
        },
        {
          title: "Is the music in the video licensed?",
          text: "Without a licence, a platform can mute or remove your video, just when it is doing well.",
        },
        {
          title: "What if you fall ill?",
          text: "A serious provider has a network that can take over. Ask how that is arranged.",
        },
      ],
    },
    {
      title: "What determines the price",
      paragraphs: [
        "Do not compare quotes on hourly rate alone. Being there on the day is one part of the work, post-production is the other. Look at the number of hours and people, the video editing, the number of versions and formats, travel costs, rush delivery and usage rights.",
        "A lower hourly rate with separate costs per edited photo can end up more expensive than a higher rate that includes everything. So ask for one total price for what you need.",
      ],
    },
  ],
  checklist: [
    "Date, venue, address and parking or loading instructions",
    "Programme with times, including build-up and sound check",
    "Three goals: what will you use the images for",
    "List of moments and people that must not be missed",
    "Names of speakers, sponsors and guests of honour",
    "Contact person on the day, with phone number",
    "Brand guidelines and a few examples of images you like",
    "Agreements about guests who do not want to be shown",
    "Formats you need: landscape, vertical, press, web",
    "Deadlines for the first selection, the album and the video",
  ],
  faqs: [
    {
      question: "How far in advance should I book an event photographer?",
      answer:
        "As soon as the date and venue are fixed. Large events with several photographers need more time to put a team together and brief it.",
    },
    {
      question: "Can one person do photo and video at the same time?",
      answer:
        "Sometimes, for a small event with few fixed moments, but you always give something up. For speeches, award presentations or performances we recommend a separate photographer and videographer.",
    },
    {
      question: "Do I need permission from guests?",
      answer:
        "Tell guests in advance that photos and videos will be made and what for. Give them an easy way to let you know they do not want to be shown. For children, you need their parents' permission. If in doubt, consult a lawyer or your privacy officer.",
    },
    {
      question: "Is a local photographer from Utrecht better?",
      answer:
        "It saves travel time, and the photographer often knows the venues. Experience with your type of event matters more. We are based in Utrecht and work throughout the Netherlands.",
    },
  ],
};
