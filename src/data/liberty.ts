export const client = 'https://app.jobtread.com/web-forms/22TUrdzsnr2mhUWjWGyJkhmW3yuScxiu8t'
export const trades = 'https://app.jobtread.com/web-forms/22TVkHTJPEPL8AxVMmPpPxFy7EJ2nBbuVK'
export const facebook = 'https://facebook.com/profile.php?id=61568622571501'
export const communities = ['South Tampa','Hyde Park','St. Petersburg','Belleair','Belleair Bluffs','Clearwater Beach','Indian Rocks Beach','Madeira Beach','Dunedin','Palm Harbor','East Lake','Tarpon Springs']
export const photos:Record<string,string> = {
 kitchen:'Copper pendant lights above a stone island and illuminated glass cabinets',
 coastal:'Navy island with woven stools, pendant lights and white cabinetry',
 living:'An open living area with a view of the kitchen and built-in bar',
 'open-island':'An island overlooking the living area and glass patio doors',
 cabinets:'Lighted glass-front cabinetry and stone counters',
 copper:'Flowers and copper pendants reflected in a polished kitchen island',
 entry:'Tropical planting along the front walk of a stucco home',
 exterior:'Custom Florida home with a paved drive and mature palms',
 windows:'Front entry, windows and trim on a Florida home',
 dining:'Dining table framed by paneled walls and custom millwork',
 pantry:'Floor-to-ceiling cabinetry beside a breakfast table',
 hearth:'Black fireplace surround with white millwork',
 bar:'A built-in beverage station with an illuminated stone backsplash',
 coffee:'Floating shelves above a built-in espresso station',
 bath:'Stone shower and wood vanity beneath a round mirror',
 powder:'Botanical wallpaper and a dark vanity in a powder room',
 'utility-shower':'A glass shower beside a laundry alcove',
 utility:'Laundry and vanity storage in a remodeled bathroom',
 cali:'Woven pendant lights and greenery above the dining room at Cali',
 'cali-loft':'View across the dining room at Cali from above',
 'cali-art':'Artwork, planting and woven shades under an open ceiling at Cali',
 'cali-oven':'Stone counter and oven with hanging pendants at Cali',
 'cali-bath':'Wall-mounted basin and textured tiles in the restaurant restroom',
 owners:'Liberty Custom Builders co-owners Jacob and Brett'
}
export const services=[
 {id:'kitchens',title:'Kitchen Remodeling',img:'copper',price:'From $32,000',intro:'Start with the way you cook. A prep area within reach of the sink, a place to set down groceries and an island with room for company can change how the whole house works.',scope:'Our team plans the layout, cabinetry, counters, lighting, plumbing and flooring together. Taylor, our in-house designer, helps you compare finishes in your own light before ordering.',cost:'The layout, cabinet construction, stone selection and any changes to utilities shape your final proposal.',gallery:'kitchen'},
 {id:'whole-home',title:'Whole-Home Remodeling',img:'living',price:'From $90 per sq ft',intro:'When several rooms need work, one plan ties together floor levels, sight lines, lighting and finishes. We review the structure and utilities before deciding what can move.',scope:'On one two-story renovation, our team replaced a load-bearing wall with a large beam to open up the floor plan. We coordinate structural work with flooring, cabinetry and trim so transitions feel natural.',cost:'Materials and finishes can change the total considerably. Your proposal lays out the scope and selections for each space.',gallery:'open'},
 {id:'additions',title:'Home Additions',img:'entry',intro:'A new suite, an expanded kitchen or a larger living room should feel like it belongs to the original house.',scope:'We look at circulation, rooflines and the connection to the existing structure. Our team coordinates the new space with the windows, flooring, exterior finishes and interior trim you already have.'},
 {id:'custom-homes',title:'Custom Homes',img:'exterior',intro:'Starting with a lot or a set of drawings? Bring both the constraints of the site and the routines you want your home to support.',scope:'We work through layout, construction details, material selections and scheduling together. Jacob or Brett is on site each working day, and our team sends a plan for the week ahead.'},
 {id:'bathrooms',title:'Bathroom Remodeling',img:'bath',gallery:'bath',intro:'Good bathroom design starts with space to move. We plan the shower, vanity, lighting and storage around your daily routine.',scope:'Taylor guides your tile, fixture, hardware and finish selections. Our team reviews the condition of the room, changes to plumbing and the extent of tile work before preparing your proposal.'},
 {id:'windows-doors',title:'Windows & Doors',img:'windows',intro:'Windows and doors affect daylight, privacy, comfort and the way you move between indoors and out.',scope:'We compare opening sizes, operating styles, glazing, frame profiles and finish options with you. The proposal accounts for the work around each opening, including adjacent trim and finishes.'},
 {id:'commercial',title:'Restaurants & Commercial',img:'cali',intro:'Every day your dining room is closed matters. Our team plans restaurant build-outs and front-of-house renovations in Tampa and St. Petersburg around your target opening date.',scope:'Jacob leads the work on site. You receive a daily email covering progress, upcoming trades and decisions that could affect the schedule. We also take on selected fitness studios and condominium projects.',gallery:'cali'}
]
export const projects=[
 {id:'cali',name:'Cali Restaurant',type:'Restaurant build-out',description:'Woven pendants bring the scale of the high ceiling down to the tables. A stone counter frames the open kitchen, with clear paths between seating and service.',images:['cali','cali-loft','cali-oven','cali-art','cali-bath']},
 {id:'open',name:'Open-Plan Living',type:'Whole-home remodel',description:'A long island connects the kitchen to the living room. Matching stone and softly lit shelves carry the kitchen finishes into a separate beverage station.',images:['living','coastal','open-island','bar']},
 {id:'kitchen',name:'The Copper Kitchen',type:'Kitchen remodel',description:'Three copper pendants pick up the warm tones in the stone. Illuminated cabinets keep glassware in view and leave the island clear for cooking and gathering.',images:['kitchen','copper','cabinets','powder']},
 {id:'millwork',name:'Built-in Details',type:'Residential interiors',description:'A closer look at the details that give a room its character, from the fireplace surround to the grain of a floating shelf.',images:['dining','hearth','coffee','pantry']},
 {id:'bath',name:'Bath & Laundry',type:'Bathroom remodeling',description:'Stone, patterned walls and a mix of painted and wood cabinetry across several bathroom projects.',images:['bath','powder','utility','utility-shower']},
]
export const steps=[
 ['First conversation','Taylor gathers your ideas, timing and contact information. Jacob or Brett follows up for a discovery call to define the scope.'],
 ['Site visit & proposal','We walk the property with you, review what can stay and what needs to change, and prepare a detailed written proposal.'],
 ['Design & selections','Taylor, our in-house designer, guides you through each finish, from cabinetry and stone to tile, fixtures and hardware. Together you settle the selections before construction.'],
 ['Construction','Jacob or Brett is on site every day work is underway. Homeowners receive a plan for the week ahead. Restaurant operators receive daily emails. If a problem comes up, we explain the options and their impact before you decide.'],
 ['Walkthrough & warranty','We walk the finished space together and address remaining details. Every project includes at least one year of workmanship coverage. For material defects, we work with the supplier and manufacturer on your behalf.']
]
export const faq=[
 ['How much will my project cost?','Kitchen remodels start at $32,000 and whole-home renovations at $90 per square foot. Materials, layout changes and the condition of your property affect the total. We prepare a project-specific proposal after seeing your space.'],
 ['How long will the work take?','The scope, permits and delivery dates for items such as cabinetry and windows shape the schedule. We review the sequence with you before work begins and update you as it progresses.'],
 ['Can I stay in my home during a remodel?','That depends on access to a working kitchen and bath, the extent of demolition and whether we can separate the work area. We discuss those details during your site visit.'],
 ['What does a typical day on site look like?','Jacob or Brett coordinates the trades on site. We agree on access, work hours, protection of adjacent rooms and cleanup arrangements before the first day.'],
 ['When can you start?','Our schedule changes with each project. Share your preferred dates when you contact Taylor so our team can review availability and lead times.'],
 ['Is design guidance included?','Yes. Taylor, our in-house designer, works with you on material and finish selections as a standard part of every project.'],
 ['Do you offer financing?','Yes. Financing options are available through Acorn Finance. Ask Taylor for details when you discuss your project.'],
 ['What warranty do you offer?','Every job carries a workmanship warranty of at least one year. Our team also helps resolve material claims directly with suppliers and manufacturers.'],
 ['Can you include flooring, windows and doors?','Yes. Let us know about related work during the site visit so we can coordinate it with the main project and include it in the proposal.'],
 ['Do you build and renovate restaurants?','Yes. We take on restaurant build-outs and front-of-house renovations, with daily email updates for owners and operators.']
]
