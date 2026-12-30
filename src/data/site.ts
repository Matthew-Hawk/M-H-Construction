import { portfolio } from './portfolio';

export const business = {
  name: 'M&H Construction',
  phone: '979-739-7486',
  phoneHref: 'tel:+19797397486',
  email: 'Matthew@mandhconstructionbcs.com',
  emailHref: 'mailto:Matthew@mandhconstructionbcs.com',
  facebook: 'https://www.facebook.com/mandhconstructionbcs/',
  // Source for the 2011 start, 2016 accreditation, and A+ rating. Recheck yearly.
  bbb: 'https://www.bbb.org/us/tx/bryan/profile/remodel-contractors/m-h-construction-0825-1000129948',
  founded: '2011',
};

export const services = [
  {
    slug: 'kitchen-remodeling', name: 'Kitchen Remodeling', short: 'Kitchens', singular: 'Kitchen',
    card: portfolio['kitchen-white-subway-tile'],
    hero: portfolio['edited-kitchen-green-cabinets'],
    photos: [portfolio['edited-kitchen-island'], portfolio['edited-kitchen-white-cabinets'], portfolio['kitchen-white-subway-tile']],
    summary: 'Cabinets, islands, countertops, and tile, planned around how you cook and gather.',
    intro: 'M&H Construction remodels kitchens for homeowners in Bryan, College Station, and Brazos County. Bring finished plans, a few saved photos, or just a list of what isn’t working, and we’ll shape the project with you.',
    work: [
      ['Cabinets & islands', 'White shaker, painted two-tone, and natural wood cabinets, with islands and full-height pantry storage.'],
      ['Countertops & tile', 'New counters and backsplashes, from simple subway tile to patterned tile.'],
      ['Sinks, floors & finishes', 'Farmhouse and undermount sinks, new flooring, open shelves, and the details that finish the room.'],
    ],
    guide: {
      title: 'Before your first call',
      lead: 'Spend a few days noticing how your kitchen works, then make three short lists.',
      items: [
        ['Keep', 'What you like and want to preserve. Keeping the current layout can be a good choice.'],
        ['Improve', 'The problems to solve, such as a drawer that blocks the dishwasher or too little counter space.'],
        ['Explore', 'Ideas you like but haven’t committed to. A few photos help, even of very different kitchens.'],
      ],
    },
    questions: [
      ['Do I need a finished design before I call?', 'No. We can work from your own ideas, a rough sketch, or finished plans. Some projects also need design help, and we’ll talk about that early.'],
      ['Can we keep the existing layout?', 'Often, yes. Tell us what you want to keep and what you want to change, and we’ll look at what that means for your kitchen.'],
      ['Will I be able to use my kitchen during the remodel?', 'Plan on losing some or all of it for part of the project. Before work starts, we’ll talk through which areas are affected so you can plan for meals and storage.'],
      ['What affects the cost of a kitchen remodel?', 'The size of the room, cabinet and countertop choices, layout changes, and what we find behind the walls. Moving plumbing or electrical adds work. If you have a budget in mind, share it. If not, ask us for guidance.'],
      ['Where do you work?', 'Bryan, College Station, and the rest of Brazos County. We consider projects farther out based on their size.'],
    ],
  },
  {
    slug: 'bathroom-remodeling', name: 'Bathroom Remodeling', short: 'Bathrooms', singular: 'Bathroom',
    card: portfolio['edited-bathroom-shiplap'],
    hero: portfolio['edited-bathroom-shiplap'],
    photos: [portfolio['edited-bathroom-shower'], portfolio['bathroom-soaking-tub'], portfolio['edited-bathroom-blue']],
    summary: 'Tiled showers, tubs, vanities, and floors that work better every day.',
    intro: 'M&H Construction remodels bathrooms for homeowners in Bryan, College Station, and Brazos County. Tell us what isn’t working, whether it’s a dated shower, too little storage, or the whole room, and we’ll plan it with you.',
    work: [
      ['Showers & glass', 'Tiled walk-in showers with accent borders, handheld showerheads, and glass enclosures.'],
      ['Tubs & surrounds', 'New bathtubs with tile or solid surrounds.'],
      ['Vanities, floors & finishes', 'Vanities and sinks, tile floors, lighting, and wall finishes such as shiplap.'],
    ],
    guide: {
      title: 'What shapes the cost',
      lead: 'Two bathrooms can look alike in photos and need very different work. These matter most.',
      items: [
        ['How much changes', 'Keeping the shower, toilet, and vanity where they are usually costs less than moving the plumbing.'],
        ['What’s underneath', 'Leaks, soft subfloors, and old plumbing need fixing first. If you know about one, tell us early.'],
        ['Tile and fixtures', 'Tile size and pattern affect labor as well as material. Ask what is included in any quote you compare.'],
      ],
    },
    questions: [
      ['Can you work with my ideas or plans?', 'Yes. We can work from photos, a rough idea, or finished plans, and talk about design help where the project needs it.'],
      ['How long will a bathroom remodel take?', 'It depends on the scope, your selections, and how quickly materials arrive. We’ll go over the expected schedule for your project before work starts.'],
      ['Will I be able to use the bathroom during the work?', 'Usually not while it’s torn out. If it’s your only bathroom, tell us at the first conversation so we can plan around it.'],
      ['What should I look for when comparing quotes?', 'Compare what’s included before you compare totals: demolition, prep, fixtures, installation, and cleanup. Ask how open selections and unexpected repairs are priced.'],
      ['Where do you work?', 'Bryan, College Station, and the rest of Brazos County. We consider projects farther out based on their size.'],
    ],
  },
];

export const process = [
  { title: 'Start a conversation', text: 'Call, email, or send the form. Tell us what you want to change and what part of town you’re in. A rough budget helps, but you don’t need one.' },
  { title: 'Agree on the plan', text: 'We work through the scope, materials, timing, and any design help or specialist work, and settle it with you before construction starts.' },
  { title: 'Build it, then walk it', text: 'We build to the plan we agreed on. When it’s finished, we walk through the space together.' },
];
