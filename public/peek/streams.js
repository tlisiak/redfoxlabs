// Peek prototype catalog. One entry per vetted live view.
//
// source: { videoIds: [...] } YouTube live videos to try in order, and/or { channelId } to
//         embed whatever that channel is currently broadcasting (survives stream restarts).
//         Open check.html to see which sources are working right now.
// scout:  optional channel IDs (UC…) or @handles the stream check searches for live videos,
//         so a dead source can be replaced by the channel's current stream. Never played directly.
// expect: { title: [...] } words the live video's title must contain (any one, accents and
//         case ignored). The page refuses a source that plays something else, and the stream
//         check flags it, so a channel switching cams can't put the wrong place on screen.
// paused: why a view is out of rotation (e.g. every known ID died). It returns on its own once
//         the stream check auto-finds an on-target live video on one of its scout channels.
// hours:  optional local-time window [start, end) when the camera is worth showing.
//         Without it, a view is eligible while the sun is up (or always, if night: true).
// verify: true marks streams whose live status couldn't be confirmed during research.
window.PEEK_STREAMS = [
  {
    id: "namib",
    name: "Namib Desert Waterhole",
    place: "Gondwana Namib Park",
    country: "Namibia",
    lat: -24.07,
    lng: 15.93,
    tz: "Africa/Windhoek",
    // iQOHVoyun2k (a third-party re-stream) ended Dec 2025 (API check, Oct 5 2026).
    source: { videoIds: ["ydYDqZQpim8"] },
    scout: ["UC9X6gGKDv2yhMoofoeS7-Gg"],
    night: true,
    expect: { title: ["Namib Desert"] },
    credit: { name: "NamibiaCam · Gondwana Collection", url: "https://gondwana-collection.com/namib-desert-live-stream" },
    headline: "A solar-powered waterhole on the edge of the oldest desert on Earth.",
    looking:
      "An artificial waterhole on an open gravel plain, about 8 km from Namib Desert Lodge. Behind it are the red dunes and fossilised sandstone of the Namib. Everything that lives out here eventually comes to drink.",
    watchFor: [
      "Gemsbok (oryx), with their long, dead-straight horns",
      "Springbok, ostrich and black-backed jackals around dusk",
      "After dark, the infrared camera picks up brown hyena, and now and then a leopard or cheetah",
    ],
    history:
      "This plain used to be farmland. Gondwana Collection turned it into a nature reserve and brought back game species that once lived here. The waterhole was built in 2006. The camera runs on solar power and beams its signal 35 km across the dunes to the nearest service provider.",
    facts: [
      "The Namib is widely considered the oldest desert in the world.",
      "The Namib Sand Sea has been a UNESCO World Heritage Site since 2013.",
      "Gemsbok can go a long time without drinking. Instead of sweating, they let their body temperature climb on hot days to save water.",
    ],
    sources: [
      { label: "Gondwana: Namib Desert live stream", url: "https://gondwana-collection.com/namib-desert-live-stream" },
      { label: "Gondwana: Waterhole FAQ", url: "https://gondwana-collection.com/waterhole-camera/faq-0" },
    ],
  },
  {
    id: "fuji",
    name: "Mount Fuji over Lake Kawaguchiko",
    place: "Mt. Fuji Panoramic Ropeway, Fujikawaguchiko",
    country: "Japan",
    lat: 35.5003,
    lng: 138.7686,
    tz: "Asia/Tokyo",
    // vhaZLwUwP9w and mbeid4wxX5s ended (Nov 2025, Oct 1 2026).
    source: { videoIds: ["Sv9hcJ3k5h4", "bdUbACCWmoY"] },
    expect: { title: ["Fuji", "富士"] },
    credit: { name: "Mt. Fuji Panoramic Ropeway", url: "https://www.youtube.com/watch?v=Sv9hcJ3k5h4" },
    headline: "Japan's sacred volcano, seen from a mountaintop above the Fuji Five Lakes.",
    looking:
      "Mount Fuji (3,776 m), Japan's highest mountain, seen from the top of the Panoramic Ropeway above Lake Kawaguchiko. The lake is one of the Fuji Five Lakes. The dark green carpet at the base of the mountain is Aokigahara forest.",
    watchFor: [
      "Fuji is shy. Clouds often hide it by midday, so mornings are your best shot",
      "Kasa-gumo, the lens-shaped 'hat' clouds that settle over the summit",
      "The first snowcap of the season, which usually shows up in early autumn",
    ],
    history:
      "Fuji is an active volcano. Its last eruption, the Hōei eruption of 1707–08, came 49 days after a huge earthquake and dropped ash on Edo (now Tokyo), about 100 km away. An earlier eruption in 864 sent lava flows that dammed rivers, formed several of the Five Lakes, and laid the ground Aokigahara forest grows on today.",
    facts: [
      "UNESCO listed Fuji in 2013 as a cultural site, not a natural one, because of its influence on Japanese art and religion.",
      "Hokusai's 'Thirty-six Views of Mount Fuji' (which includes The Great Wave) is the most famous example of that influence.",
    ],
    sources: [
      { label: "Wikipedia: Mount Fuji", url: "https://en.wikipedia.org/wiki/Mount_Fuji" },
      { label: "Wikipedia: Hōei eruption", url: "https://en.wikipedia.org/wiki/H%C5%8Dei_eruption" },
      { label: "nippon.com: Fuji's eruptions", url: "https://www.nippon.com/en/japan-data/h00420/mount-fuji%E2%80%99s-history-of-eruptions.html" },
    ],
  },
  {
    id: "venice",
    name: "Rialto Bridge, Grand Canal",
    place: "Venice, from Palazzo Bembo",
    country: "Italy",
    lat: 45.4379,
    lng: 12.3359,
    tz: "Europe/Rome",
    // nviU2HYj-Jc: listed live on the channel by the stream check, Oct 5 2026 (the IDs from
    // research, Kmf_wiTFuXY and K_Vg94nBiaY, had been removed). The channel embed is a last resort;
    // expect.title stops it from showing one of the channel's other Venice cams.
    source: { videoIds: ["nviU2HYj-Jc"], channelId: "UCMpn1qLudF-zb4M4bqxLIbw" },
    expect: { title: ["Rialto"] },
    credit: { name: "I Love You Venice", url: "https://www.youtube.com/channel/UCMpn1qLudF-zb4M4bqxLIbw" },
    headline: "Venice's main street, where the traffic is all boats.",
    looking:
      "The Rialto Bridge over the Grand Canal, seen from Palazzo Bembo. The canal is the city's main road. Vaporetti (water buses), delivery barges, water taxis and gondolas all share it.",
    watchFor: [
      "The morning rush of supply barges delivering to shops and restaurants",
      "Gondolas, traditionally all black",
      "The crowd on the bridge itself. Its arcades are lined with shops",
    ],
    history:
      "The Rialto has been Venice's commercial heart for centuries. Earlier wooden bridges here kept failing, with one collapsing under a crowd in 1444. The stone bridge you're looking at was finished in 1591 to a design by Antonio da Ponte, which beat out proposals attributed to Michelangelo and Palladio. It's the oldest of the bridges across the Grand Canal.",
    facts: [
      "Venice is built on 118 small islands in a lagoon, on foundations of wooden piles driven into the mud.",
      "The Grand Canal snakes about 3.8 km through the city in a reverse-S shape.",
    ],
    sources: [
      { label: "Wikipedia: Rialto Bridge", url: "https://en.wikipedia.org/wiki/Rialto_Bridge" },
      { label: "Treffpunkt Venedig: Venice webcams", url: "https://www.treffpunkt-venedig.de/en/venice-webcams/" },
    ],
  },
  {
    id: "jokulsarlon",
    name: "Jökulsárlón Glacier Lagoon",
    place: "Vatnajökull National Park",
    country: "Iceland",
    lat: 64.0484,
    lng: -16.1795,
    tz: "Atlantic/Reykjavik",
    // WDHSEuMUb3w ended in 2020 (API check, Oct 5 2026). Needs a new source and a scout channel.
    source: {},
    paused: "The only stream we had ended in 2020. Needs a new source.",
    expect: { title: ["Jokulsarlon", "Glacier Lagoon"] },
    credit: { name: "Live from Iceland", url: "https://www.youtube.com/watch?v=WDHSEuMUb3w" },
    headline: "Icebergs drifting from a glacier to the sea.",
    looking:
      "Iceland's glacier lagoon. Icebergs break off Breiðamerkurjökull, an outlet glacier of the huge Vatnajökull ice cap, drift across the lagoon, then squeeze through a short channel out to the Atlantic.",
    watchFor: [
      "Seals hauled out on the ice or popping up between bergs",
      "Bright blue icebergs. Old, dense glacier ice absorbs red light, so it glows blue",
      "An iceberg rolling over as it melts and its balance shifts",
    ],
    history:
      "This lagoon didn't exist a century ago. It started forming around 1934–35 as the glacier retreated. In 1975 it covered about 8 km². Today it's around 25 km² and still growing, and at 284 m it's the deepest lake in Iceland.",
    facts: [
      "Across the road is Diamond Beach, where chunks of ice wash up on black volcanic sand.",
      "The lagoon has appeared in two Bond films, A View to a Kill and Die Another Day.",
    ],
    sources: [
      { label: "Wikipedia: Jökulsárlón", url: "https://en.wikipedia.org/wiki/J%C3%B6kuls%C3%A1rl%C3%B3n" },
      { label: "Guide to Iceland: Jökulsárlón", url: "https://guidetoiceland.is/travel-iceland/drive/jokulsarlon" },
    ],
  },
  {
    id: "kaanapali",
    name: "Kāʻanapali Beach & Black Rock",
    place: "West Maui, Hawaiʻi",
    country: "United States",
    lat: 20.9262,
    lng: -156.6955,
    tz: "Pacific/Honolulu",
    // The channel's only live stream (RLv4FlYmrM4) blocks embedding (API check, Oct 5 2026).
    source: {},
    scout: ["UCIQVWkOilfxoQSFcban_d-A"],
    paused: "The owner blocks embedding on this channel's stream. Needs another Kāʻanapali source.",
    expect: { title: ["Kaanapali", "Black Rock", "Maui"] },
    credit: { name: "Maui Live Cam", url: "https://www.youtube.com/channel/UCIQVWkOilfxoQSFcban_d-A" },
    headline: "A sacred lava point on one of the best beaches in America.",
    looking:
      "Kāʻanapali Beach on Maui's west shore, with Puʻu Kekaʻa (Black Rock), an old lava formation, jutting into the sea. Across the channel are the islands of Lānaʻi and Molokaʻi.",
    watchFor: [
      "Humpback whales breaching, November through April",
      "The cliff dive off Black Rock every evening at sunset",
      "Snorkelers around the rock, one of Maui's best reef spots",
    ],
    history:
      "In Hawaiian tradition, Puʻu Kekaʻa is a leina a ka ʻuhane, a 'leap of the soul', where the spirits of the dead jump into the afterlife. Kahekili, the last ruling chief of Maui, famously leapt from it in lele kawa, a feet-first, splashless dive, to show his courage. The nightly sunset dive has honored him since 1963.",
    facts: [
      "Humpbacks swim thousands of miles from Alaska every winter to breed and calve in the warm, shallow water between these islands.",
    ],
    sources: [
      { label: "To-Hawaii: Puʻu Kekaʻa", url: "https://www.to-hawaii.com/maui/ancientsites/puukekaa.php" },
      { label: "Sheraton Maui: cliff dive ceremony", url: "https://www.marriott.com/en-us/hotels/hnmsi-sheraton-maui-resort-and-spa/experiences/" },
    ],
  },
  {
    id: "kelp",
    name: "Kelp Forest",
    place: "Monterey Bay Aquarium, Cannery Row",
    country: "United States",
    lat: 36.6183,
    lng: -121.9018,
    tz: "America/Los_Angeles",
    source: { videoId: "w3LjpFhySTg" },
    scout: ["UCnM5iMGiKsZg-iOlIO2ZkdQ"],
    hours: [7, 19],
    expect: { title: ["Kelp"] },
    credit: { name: "Monterey Bay Aquarium", url: "https://www.montereybayaquarium.org/animals/live-cams" },
    headline: "A diver's-eye view of a swaying underwater forest.",
    looking:
      "Inside the Kelp Forest exhibit, a 28-foot-tall, 335,000-gallon tank that recreates the ecosystem just outside the aquarium walls in Monterey Bay.",
    watchFor: [
      "Leopard sharks gliding along the bottom",
      "Silver schools of sardines turning all at once",
      "Divers during feeding time",
    ],
    history:
      "When the aquarium opened in October 1984, this was the first living kelp forest ever shown in an aquarium. The building sits on Cannery Row, in a former sardine cannery from the era John Steinbeck wrote about.",
    facts: [
      "Giant kelp can grow up to eight inches a day in the wild, and more than four inches a day in this exhibit.",
    ],
    sources: [
      { label: "Monterey Bay Aquarium: Kelp Forest", url: "https://www.montereybayaquarium.org/visit/exhibits/kelp-forest" },
      { label: "Monterey Bay Aquarium: Facts & figures", url: "https://newsroom.montereybayaquarium.org/press/facts-figures" },
    ],
  },
  {
    id: "oldfaithful",
    name: "Old Faithful",
    place: "Upper Geyser Basin, Yellowstone",
    country: "United States",
    lat: 44.4605,
    lng: -110.8281,
    tz: "America/Denver",
    // VJSMy-H_GKE was an unofficial re-stream and ended Mar 2026. Needs the official NPS feed.
    source: {},
    paused: "The stream we had was an unofficial re-stream and has ended. Needs the official NPS feed.",
    expect: { title: ["Old Faithful", "Upper Geyser"] },
    scout: ["@usgs"],
    credit: { name: "National Park Service", url: "https://www.nps.gov/yell/learn/photosmultimedia/webcams.htm" },
    headline: "The world's most famous geyser, in the world's first national park.",
    looking:
      "Old Faithful in Yellowstone's Upper Geyser Basin, home to the largest concentration of geysers on the planet.",
    watchFor: [
      "A crowd gathering on the boardwalk usually means an eruption is close",
      "Small 'preplay' splashes just before the main eruption",
      "Bison wandering through the basin like they own it (they do)",
    ],
    history:
      "Rangers predict each eruption from the length of the previous one, and about 90% of predictions land within ±10 minutes. The median gap between eruptions is about 102 minutes. Yellowstone became the world's first national park in 1872.",
    facts: [
      "Eruptions reach 106 to over 180 feet, averaging about 130.",
      "Each eruption lasts 1.5 to 5 minutes and throws out 3,700 to 8,400 gallons of water.",
    ],
    sources: [
      { label: "NPS: Exploring Old Faithful", url: "https://www.nps.gov/yell/planyourvisit/exploreoldfaithful.htm" },
      { label: "Wikipedia: Old Faithful", url: "https://en.wikipedia.org/wiki/Old_Faithful" },
    ],
  },
  {
    id: "tahoe",
    name: "Lake Tahoe from Zephyr Cove",
    place: "Zephyr Cove, Nevada",
    country: "United States",
    lat: 39.006,
    lng: -119.949,
    tz: "America/Los_Angeles",
    source: { videoId: "Lk0Z5ExUWL0" },
    expect: { title: ["Tahoe"] },
    credit: { name: "ABC7 News Bay Area", url: "https://abc7news.com" },
    headline: "The largest alpine lake in North America, and one of the clearest.",
    looking:
      "Lake Tahoe from Zephyr Cove on the Nevada shore, looking west across the water to the Sierra Nevada.",
    watchFor: [
      "The color shift from turquoise shallows to deep cobalt farther out",
      "Afternoon wind kicking up whitecaps",
      "The MS Dixie II paddlewheeler, which sails out of Zephyr Cove",
    ],
    history:
      "This basin has been the homeland of the Washoe people for thousands of years. Tahoe is famous for its clarity: in the late 1960s you could see a white disk 97.4 feet down. Development and runoff clouded the water, and in 2025 the annual average was 69.2 feet.",
    facts: [
      "At 1,645 feet at its deepest, Tahoe is one of the deepest lakes in the United States.",
    ],
    sources: [
      { label: "UC Davis: Tahoe clarity report", url: "https://www.ucdavis.edu/climate/news/lake-tahoe-clarity-report-trend-stable-not-improving" },
      { label: "EPA: About Lake Tahoe", url: "https://www.epa.gov/lake-tahoe/about" },
    ],
  },
  {
    id: "sfbay",
    name: "San Francisco Bay",
    place: "Treasure Island, San Francisco",
    country: "United States",
    lat: 37.8234,
    lng: -122.3707,
    tz: "America/Los_Angeles",
    source: { videoId: "BSWhGNXxT9A" },
    expect: { title: ["San Francisco", "Golden Gate", "Bay"] },
    credit: { name: "Mersea Restaurant", url: "https://www.youtube.com/watch?v=BSWhGNXxT9A" },
    headline: "The city, the bridge and the fog, from an island built for a world's fair.",
    looking:
      "San Francisco Bay from Treasure Island: the city skyline across the water, the Golden Gate Bridge out toward the Pacific, and the Marin Headlands beyond.",
    watchFor: [
      "Fog pouring in through the Golden Gate on summer afternoons",
      "Container ships heading to and from the Port of Oakland",
      "Sunset lining up right behind the bridge",
    ],
    history:
      "Treasure Island is man-made. The Army Corps of Engineers built it in 1936–37 from about 19 million cubic yards of bay sand, for the 1939–40 Golden Gate International Exposition, which celebrated the brand-new Bay Bridge and Golden Gate Bridge. The fair drew 17 million visitors.",
    facts: [
      "The island covers 385 acres, all of it dredged from the bay floor next to Yerba Buena Island.",
    ],
    sources: [
      { label: "Wikipedia: Treasure Island", url: "https://en.wikipedia.org/wiki/Treasure_Island,_San_Francisco" },
      { label: "Wikipedia: Golden Gate International Exposition", url: "https://en.wikipedia.org/wiki/Golden_Gate_International_Exposition" },
    ],
  },
  {
    id: "matterhorn",
    name: "The Matterhorn",
    place: "Matterhorn Glacier Paradise, Zermatt",
    country: "Switzerland",
    lat: 45.9387,
    lng: 7.7296,
    tz: "Europe/Zurich",
    // o9puACFGW0o is a recording, not a livestream (API check, Oct 5 2026).
    source: {},
    paused: "The video we had is a recording, not a live stream. Needs a live Zermatt source.",
    expect: { title: ["Matterhorn", "Zermatt"] },
    credit: { name: "Zermatt Bergbahnen", url: "https://www.youtube.com/watch?v=o9puACFGW0o" },
    headline: "The most recognizable mountain on Earth, from 3,883 m up.",
    looking:
      "The Matterhorn (4,478 m) seen from Matterhorn Glacier Paradise on the Klein Matterhorn, one of the highest cable-car stations in Europe. The peak sits right on the border between Switzerland and Italy, where it's called Monte Cervino.",
    watchFor: [
      "Alpenglow, when the peak turns pink at sunrise and sunset",
      "A banner cloud streaming off the summit like a flag",
    ],
    history:
      "On 14 July 1865, Edward Whymper's party of seven became the first to reach the summit. On the way down, Douglas Hadow slipped and pulled three others with him, and all four fell about 1,400 m to the glacier below. The tragedy made the Matterhorn famous overnight.",
    facts: [
      "Its pyramid shape was carved by glaciers eroding the mountain from several sides at once.",
    ],
    sources: [
      { label: "Wikipedia: Matterhorn", url: "https://en.wikipedia.org/wiki/Matterhorn" },
      { label: "Wikipedia: First ascent of the Matterhorn", url: "https://en.wikipedia.org/wiki/First_ascent_of_the_Matterhorn" },
    ],
  },
  {
    id: "tembe",
    name: "Tembe Elephant Park",
    place: "Tau Waterhole, Maputaland",
    country: "South Africa",
    lat: -26.95,
    lng: 32.42,
    tz: "Africa/Johannesburg",
    // VUJbDTIYlM4 ended 2026-04-08 (stream check, Oct 5).
    source: { videoIds: ["0P_LBKqVbfs"] },
    scout: ["UC-2KSeUU5SMCX6XLRD-AEvw"],
    expect: { title: ["Tembe"] },
    credit: { name: "Africam · explore.org", url: "https://explore.org/livecams/africam/tembe-elephant-park" },
    headline: "A waterhole where some of Africa's biggest elephants come to drink.",
    looking:
      "Tau Waterhole, seen from the hide in Tembe Elephant Park, a 300 km² reserve on South Africa's border with Mozambique. The dense sand forest around it hides everything until it walks into the open.",
    watchFor: [
      "Elephant herds, and the park's famously large-tusked bulls",
      "Giraffe, zebra and nyala coming in to drink",
      "Lions or a cheetah, if you're lucky",
    ],
    history:
      "Tembe was proclaimed in 1983 as a partnership between KwaZulu-Natal's conservation authority and the Tembe Tribal Authority, one of South Africa's earliest community-run reserves. Its elephants once roamed freely into Mozambique. During the Mozambican Civil War, the ones that escaped poaching found refuge here and stayed.",
    facts: [
      "It protects the last free-ranging elephants of KwaZulu-Natal.",
      "The park holds the Big Five and more than 340 bird species.",
    ],
    sources: [
      { label: "Wikipedia: Tembe Elephant Park", url: "https://en.wikipedia.org/wiki/Tembe_Elephant_Park" },
      { label: "explore.org: Tembe cam", url: "https://explore.org/livecams/africam/tembe-elephant-park" },
    ],
  },
  {
    id: "tablemountain",
    name: "Table Mountain",
    place: "Seen across Table Bay from Bloubergstrand",
    country: "South Africa",
    lat: -33.8,
    lng: 18.46,
    tz: "Africa/Johannesburg",
    source: { videoIds: ["vOLCjL4kv-w", "jOqASqt3vVI"] },
    scout: ["@TableMountainLiveStream"],
    expect: { title: ["Table Mountain"] },
    credit: { name: "Table Mountain Live Stream", url: "https://www.youtube.com/@TableMountainLiveStream" },
    headline: "Cape Town's flat-topped mountain, across the water.",
    looking:
      "The classic postcard view: Table Mountain rising behind Cape Town, seen across Table Bay from the beach at Bloubergstrand. Its highest point, Maclear's Beacon, is 1,086 m.",
    watchFor: [
      "The 'tablecloth', a sheet of cloud that pours over the top when the south-easter blows",
      "Kitesurfers on the bay on windy afternoons",
      "Ships heading in and out of Cape Town harbour",
    ],
    history:
      "In the 1750s, the French astronomer Nicolas-Louis de Lacaille mapped the southern sky from an observatory below this mountain. He named a constellation after it, Mensa (originally Mons Mensae, 'Table Mountain'), the only constellation named after a feature on Earth.",
    facts: [
      "Table Mountain was named one of the New7Wonders of Nature in 2011.",
      "Sailors read the tablecloth cloud as a weather sign.",
    ],
    sources: [
      { label: "Wikipedia: Mensa (constellation)", url: "https://en.wikipedia.org/wiki/Mensa_(constellation)" },
      { label: "Brand South Africa: New7Wonders", url: "https://brandsouthafrica.com/105040/travel/table-mountain-one-of-the-new-seven-wonders/" },
    ],
  },
  {
    id: "sydney",
    name: "Sydney Harbour",
    place: "Harbour Bridge & Opera House",
    country: "Australia",
    lat: -33.852,
    lng: 151.211,
    tz: "Australia/Sydney",
    // Old IDs fwhOL-pDaG8 and hhdI4mN6ueM ended Nov 2024. 5uZa3-RMFos is WebcamSydney 1, a fixed
    // cam (WebcamSydney 2 pans), confirmed live and HD by the Data API on Oct 6 2026.
    source: { videoIds: ["5uZa3-RMFos"] },
    scout: ["@webcamsydney", "@sydneylivecamera"],
    expect: { title: ["Sydney"] },
    credit: { name: "WebcamSydney", url: "https://webcamsydney.com/" },
    headline: "The bridge, the sails and the busiest harbour in the South Pacific.",
    looking:
      "A fixed camera looking across Sydney Harbour at the Opera House, Circular Quay, The Rocks and the Harbour Bridge. It has been streaming the harbour around the clock since 2015.",
    watchFor: [
      "Ferries crossing to Manly and Circular Quay",
      "Climbers walking the arch of the bridge",
      "Cruise ships docking at the Overseas Passenger Terminal",
    ],
    history:
      "The Harbour Bridge opened in 1932. The Opera House, designed by the Danish architect Jørn Utzon, opened in 1973 after years of delays and cost overruns. In 2007 UNESCO listed it as a World Heritage Site, one of the youngest buildings ever added.",
    facts: [
      "The Opera House's roof is a series of sail-shaped shells, one of the most photographed rooflines in the world.",
    ],
    sources: [
      { label: "UNESCO: Sydney Opera House", url: "https://whc.unesco.org/en/list/166/" },
      { label: "Wikipedia: Sydney Opera House", url: "https://en.wikipedia.org/wiki/Sydney_Opera_House" },
    ],
  },
  {
    id: "copacabana",
    name: "Copacabana Beach",
    place: "Rio de Janeiro",
    country: "Brazil",
    lat: -22.971,
    lng: -43.182,
    tz: "America/Sao_Paulo",
    // 2PJfQY9LUoU ended Jan 2024.
    source: {},
    paused: "No current stream ID yet. Comes back when the stream check finds one on the channel.",
    scout: ["UC6qrG3W8SMK0jior2olka3g"],
    expect: { title: ["Copacabana"] },
    credit: { name: "EarthCam", url: "https://www.earthcam.com" },
    headline: "Four kilometres of the most famous beach in the world.",
    looking:
      "Copacabana Beach in Rio de Janeiro: a 4 km curve of sand, the Atlantic, and the black-and-white promenade along Avenida Atlântica.",
    watchFor: [
      "Beach football and footvolley games",
      "Surfers when the swell comes in",
      "The wave pattern in the promenade's stone mosaic",
    ],
    history:
      "The promenade has used a black-and-white Portuguese stone pavement since the 1930s. In 1970 the landscape architect Roberto Burle Marx redesigned it, giving it the giant geometric wave that echoes the ocean beside it. Every New Year's Eve, millions of people fill the beach.",
    facts: [
      "The mosaic alternates black basalt and white limestone, laid by hand.",
    ],
    sources: [
      { label: "Wikipedia: Copacabana", url: "https://en.wikipedia.org/wiki/Copacabana,_Rio_de_Janeiro" },
      { label: "NEH: Making the promenade modern", url: "https://www.neh.gov/article/making-promenade-modern-0" },
    ],
  },
  {
    id: "caymanreef",
    name: "Cayman Reef",
    place: "East End, Grand Cayman",
    country: "Cayman Islands",
    lat: 19.3,
    lng: -81.1,
    tz: "America/Cayman",
    // ZpnyPXloF2U is a recording, not a livestream (API check, Oct 5 2026). Watching explore.org for the live cam.
    source: {},
    paused: "The video we had is a recording. Comes back if explore.org puts the live reef cam back up.",
    scout: ["UC-2KSeUU5SMCX6XLRD-AEvw"],
    expect: { title: ["Cayman"] },
    credit: { name: "explore.org · Teens4Oceans", url: "https://explore.org/livecams/oceans/cayman-reef-cam" },
    headline: "A live seat at a fish 'car wash' on a Caribbean reef.",
    looking:
      "A solar-powered camera on a lagoon reef off Grand Cayman's East End, pointed at a boulder star coral. It's a cleaning station: bigger fish line up here so cleaner wrasse and shrimp can pick parasites off them.",
    watchFor: [
      "Blue tangs and porcupinefish waiting their turn",
      "Spotted eagle rays and southern stingrays gliding past",
      "The occasional nurse shark or Caribbean reef shark",
    ],
    history:
      "The camera is a partnership between explore.org and Teens4Oceans, a student ocean-science program. Because it runs on solar power out on the reef, it can drop out in long stretches of bad weather.",
    facts: [
      "Cleaning stations are a truce zone: predators hold still and let small cleaners swim right into their mouths.",
    ],
    sources: [
      { label: "explore.org: Cayman Reef Cam", url: "https://explore.org/livecams/oceans/cayman-reef-cam" },
    ],
  },
  {
    id: "pacificreef",
    name: "Tropical Reef",
    place: "Aquarium of the Pacific, Long Beach",
    country: "United States",
    lat: 33.762,
    lng: -118.197,
    tz: "America/Los_Angeles",
    source: { videoIds: ["DHUnz4dyb54"] },
    scout: ["UC-2KSeUU5SMCX6XLRD-AEvw"],
    expect: { title: ["Tropical Reef"] },
    hours: [8, 20],
    credit: { name: "Aquarium of the Pacific · explore.org", url: "https://www.aquariumofpacific.org/exhibits/tropical_pacific_gallery/webcam_tropical_reef" },
    headline: "Palau's Blue Corner, rebuilt in Long Beach.",
    looking:
      "The Tropical Reef Habitat, the Aquarium of the Pacific's largest exhibit: 350,000 gallons and more than 1,000 animals, modeled on the Blue Corner off Palau.",
    watchFor: [
      "The zebra shark resting on the sand",
      "Cleaner wrasse working on much bigger fish",
      "Divers during feeding presentations",
    ],
    history:
      "The real Blue Corner is a reef wall in Palau, in the western Pacific, where strong currents bring in huge schools of fish and sharks. Divers rank it among the best dive sites in the world.",
    facts: [
      "The animals range from tiny cleaner wrasse to the zebra shark.",
    ],
    sources: [
      { label: "Aquarium of the Pacific: Tropical Reef cam", url: "https://www.aquariumofpacific.org/exhibits/tropical_pacific_gallery/webcam_tropical_reef" },
    ],
  },
  {
    id: "hongkong",
    name: "Victoria Harbour from The Peak",
    place: "Victoria Peak, Hong Kong Island",
    country: "Hong Kong",
    lat: 22.271,
    lng: 114.15,
    tz: "Asia/Hong_Kong",
    // bNOWG3jcOlQ ended May 2025 (API check, Oct 5 2026).
    source: {},
    paused: "The stream we had ended in May 2025. Needs a new source.",
    expect: { title: ["Hong Kong", "Peak"] },
    night: true,
    credit: { name: "Hong Kong Peak Webcam", url: "https://www.youtube.com/watch?v=bNOWG3jcOlQ" },
    headline: "One of the densest skylines on Earth, from the top.",
    looking:
      "Looking down from Victoria Peak (552 m) over the towers of Central and Wan Chai, across Victoria Harbour to the Kowloon peninsula.",
    watchFor: [
      "Star Ferries and container ships crossing the harbour",
      "The Symphony of Lights at 8pm local time, when the towers light up together",
      "Fog swallowing the skyline from the top down",
    ],
    history:
      "The Peak Tram has been hauling people up here since 1888, the first funicular railway in Asia. The Peak was once a cool retreat for the colony's wealthy, and you needed permission to live up here.",
    facts: [
      "This is one of the few views on Peek that's just as good at night, so it stays in rotation after dark.",
    ],
    sources: [
      { label: "Wikipedia: Peak Tram", url: "https://en.wikipedia.org/wiki/Peak_Tram" },
      { label: "Lonely Planet: Victoria Peak", url: "https://www.lonelyplanet.com/points-of-interest/victoria-peak/1245445" },
    ],
  },
  {
    id: "kilauea",
    name: "Kīlauea Summit",
    place: "Halemaʻumaʻu Crater, Hawaiʻi Volcanoes National Park",
    country: "United States",
    lat: 19.405,
    lng: -155.281,
    tz: "Pacific/Honolulu",
    source: { videoIds: ["HggWKlZv9yk", "f9-oSpYpubg", "gXKuUyKt8mc"] },
    scout: ["@usgs"],
    expect: { title: ["Kilauea", "Halemaumau"] },
    night: true,
    credit: { name: "USGS Hawaiian Volcano Observatory", url: "https://www.usgs.gov/volcanoes/kilauea/summit-webcams" },
    headline: "An active volcano, live from the rim.",
    looking:
      "USGS monitoring cameras on Halemaʻumaʻu, the summit crater of Kīlauea, one of the most active volcanoes on Earth. The current eruption began on December 23, 2024 and comes in episodes.",
    watchFor: [
      "During an episode, lava fountains hundreds of feet high, glowing brightest at night",
      "Between episodes, a steaming crater floor and the occasional overflow",
      "Rain and cloud rolling over the rim and hiding everything",
    ],
    history:
      "Since December 2024 the summit has erupted in short episodes of lava fountaining, more than 50 so far. During episode 54 on August 25, 2026, the north vent fountain reached about 500 feet. In Hawaiian tradition, Halemaʻumaʻu is the home of Pele, goddess of volcanoes.",
    facts: [
      "Fountains in some episodes have topped 1,500 feet, with plumes above 20,000 feet.",
      "These are scientific cameras, so expect clouds, rain and the odd outage.",
    ],
    sources: [
      { label: "USGS: Kīlauea summit webcams", url: "https://www.usgs.gov/volcanoes/kilauea/summit-webcams" },
      { label: "USGS: Episode 54, Aug 25 2026", url: "https://www.usgs.gov/media/images/august-25-2026-episode-54-lava-fountain-and-plume-summit-kilauea" },
    ],
  },
  {
    id: "tetons",
    name: "The Grand Tetons",
    place: "Jackson Hole, Wyoming",
    country: "United States",
    lat: 43.49,
    lng: -110.76,
    tz: "America/Denver",
    // Found live on SeeJH by the stream check, Oct 5 2026 (the Teton Valley ID from research ended
    // Aug 2025): East Gros Ventre Butte PTZ, Buffalo Valley, Dornan's.
    source: { videoIds: ["j-0fhrHzEiM", "Jqo7Z9QiOEQ", "o4fKtgPVpoU"] },
    scout: ["@Seejh"],
    // Not bare "Teton": SeeJH also streams cabins and RV parks in "Teton Valley", Idaho.
    expect: { title: ["Grand Teton", "Teton View"] },
    paused: "SeeJH turned embedding off on all three Teton streams (stream check, Nov 28 2026). Needs another source.",
    credit: { name: "SeeJH", url: "https://www.youtube.com/@Seejh" },
    headline: "The youngest mountains in the Rockies, rising straight out of the valley.",
    looking:
      "The Teton Range from the valley of Jackson Hole, where the mountains jump almost 7,000 feet above the valley floor with no foothills in between. The tallest peak, the Grand Teton, is 13,775 feet. Some of these cameras pan across the range.",
    watchFor: [
      "Alpenglow on the peaks at sunrise and sunset",
      "Storms building over the range on summer afternoons",
      "Snow line creeping down the slopes in autumn",
    ],
    history:
      "French-Canadian fur trappers, working this west side as early as 1819, named the three peaks 'Les Trois Tétons'. The range is young: movement on the Teton fault began lifting it less than 9 million years ago, and the fault is still active.",
    facts: [
      "The USGS calls the Tetons the youngest range in the Rockies.",
    ],
    sources: [
      { label: "Wikipedia: Teton Range", url: "https://en.wikipedia.org/wiki/Teton_Range" },
      { label: "Visit Jackson Hole: mountain names", url: "https://visitjacksonhole.com/where-did-the-mountains-around-jackson-hole-get-their-names" },
    ],
  },
  {
    id: "niagara",
    name: "Horseshoe Falls",
    place: "Niagara Falls, Ontario",
    country: "Canada",
    lat: 43.078,
    lng: -79.075,
    tz: "America/Toronto",
    // qx7gry390YA: EarthCam's current Niagara stream, auto-found by the API check Oct 5 2026
    // (UAB9wLwku3g blocks embedding; gIv9J38Dax8 ended Feb 2026).
    source: { videoIds: ["qx7gry390YA"] },
    scout: ["UC6qrG3W8SMK0jior2olka3g"],
    expect: { title: ["Niagara"] },
    night: true,
    credit: { name: "EarthCam", url: "https://www.earthcam.com/canada/niagarafalls/thefalls/" },
    headline: "About 2,400 cubic metres of water a second, falling 51 metres.",
    looking:
      "Horseshoe Falls, the largest of Niagara's three falls, seen from above on the Canadian side. It's 51 m high and 820 m wide.",
    watchFor: [
      "Tour boats pushing into the mist at the base",
      "Rainbows in the spray on sunny afternoons",
      "The nightly illumination, which turns the falls different colors",
    ],
    history:
      "On her 63rd birthday, October 24, 1901, the schoolteacher Annie Edson Taylor became the first person to survive going over the falls, in an oak-and-iron barrel padded with a mattress. The falls have been lit at night since 1860.",
    facts: [
      "At night and in winter, half the water is diverted to hydroelectric plants, so the falls you see after dark are literally thinner.",
    ],
    sources: [
      { label: "Wikipedia: Horseshoe Falls", url: "https://en.wikipedia.org/wiki/Horseshoe_Falls" },
      { label: "Wikipedia: Annie Edson Taylor", url: "https://en.wikipedia.org/wiki/Annie_Edson_Taylor" },
    ],
  },
  {
    id: "brooksfalls",
    name: "Brooks Falls",
    place: "Katmai National Park, Alaska",
    country: "United States",
    lat: 58.555,
    lng: -155.778,
    tz: "America/Anchorage",
    // Found live on explore.org by the API check, Oct 5 2026. Seasonal: the bears (and usually
    // the cams) leave in the fall, and the check will flag it when the stream ends.
    source: { videoIds: ["J7ZrIDvqlic"] },
    scout: ["UC-2KSeUU5SMCX6XLRD-AEvw"],
    expect: { title: ["Brooks Falls"] },
    paused: "Off-season: explore.org's Brooks Falls streams dropped to standard definition in early December (stream check, Dec 8 2026). Should return with the bears in summer.",
    credit: { name: "explore.org", url: "https://explore.org/livecams/brown-bears/brown-bear-salmon-cam-brooks-falls" },
    headline: "Brown bears fishing for salmon at the most famous little waterfall in Alaska.",
    looking:
      "Brooks Falls in Katmai National Park, where brown bears line up at a short waterfall on the Brooks River and wait for sockeye salmon to jump.",
    watchFor: [
      "Bears standing at the lip of the falls, catching salmon mid-jump",
      "Mothers with cubs keeping their distance from the big males",
      "In the fall, bears at their heaviest before hibernation",
    ],
    history:
      "explore.org set up the Katmai bear cams in 2012. Every fall, viewers vote in Fat Bear Week for the bear that put on the most weight before winter. In 2026, more than 2.5 million votes were cast.",
    facts: [
      "Between June 22 and August 4, 2026, this cam drew 7.3 million views, up 70% from the same stretch in 2025.",
    ],
    sources: [
      { label: "explore.org: Fat Bear Week 2026", url: "https://www.morningstar.com/news/pr-newswire/20260922la53605/fat-bear-week-2026-brings-the-world-together-to-celebrate-wildlife-and-conservation" },
      { label: "NPS: Brooks Falls Bearcam", url: "https://www.nps.gov/katm/learn/photosmultimedia/brown-bear-salmon-cam-brooks-falls.htm" },
    ],
  },
  {
    id: "etosha",
    name: "Okaukuejo Waterhole",
    place: "Okaukuejo, Etosha National Park",
    country: "Namibia",
    lat: -19.18,
    lng: 15.93,
    tz: "Africa/Windhoek",
    // Added Oct 6 2026; both confirmed live and HD by the Data API that day.
    source: { videoIds: ["AeMUdOPFcXI", "JMMoRwYo5kE"] },
    scout: ["UC9X6gGKDv2yhMoofoeS7-Gg", "UCfn4vrrgKXCCg3rxxLRGOvg"],
    night: true,
    expect: { title: ["Okaukuejo"] },
    credit: { name: "NamibiaCam · Gondwana Collection, and Namibia Wildlife Resorts", url: "https://gondwana-collection.com/okaukuejo-live-stream" },
    headline: "A floodlit waterhole where black rhino come to drink after dark.",
    looking:
      "The permanent waterhole at Okaukuejo, the first rest camp in Etosha and the park's administrative hub, 17 km from the southern gate. It's lit by floodlights at night, so the show carries on after sunset.",
    watchFor: [
      "Black rhino, which show up here remarkably often, mostly after dark",
      "Family groups of elephant, plus giraffe, zebra and springbok",
      "Lions coming in to drink alongside everything else",
    ],
    history:
      "Okaukuejo started as a German military post in 1897, set up to help stop the rinderpest cattle plague. A fort followed in 1901, and the round tower in camp recalls it, though the current tower dates from 1963. In 1907 the governor of German South West Africa proclaimed the game reserve that became Etosha National Park.",
    facts: [
      "Etosha covers 22,270 km². The salt pan at its heart is about 120 km long and covers almost a quarter of the park.",
      "'Etosha' means 'Great White Place' in Oshindonga, after the pan.",
      "The Etosha Ecological Institute, the park's research centre, was founded at Okaukuejo in 1974.",
    ],
    sources: [
      { label: "Wikipedia: Etosha National Park", url: "https://en.wikipedia.org/wiki/Etosha_National_Park" },
      { label: "Wikipedia: Okaukuejo", url: "https://en.wikipedia.org/wiki/Okaukuejo" },
      { label: "NWR: Okaukuejo waterhole live stream", url: "https://www.nwr.com.na/okaukuejo-waterhole-live-streaming-now-available-on-dstv/" },
    ],
  },
  {
    id: "maramara",
    name: "Mara River Crossings",
    place: "Mara Triangle, Maasai Mara",
    country: "Kenya",
    lat: -1.43,
    lng: 35.04,
    tz: "Africa/Nairobi",
    // Added Oct 6 2026; all three confirmed live and HD by the Data API that day.
    source: { videoIds: ["-7GOA9KIWcs", "BaEFc79IMCA", "Io1Kle7QR-E"] },
    scout: ["UC-2KSeUU5SMCX6XLRD-AEvw"],
    expect: { title: ["Mara"] },
    credit: { name: "Africam · explore.org · Mara Conservancy", url: "https://explore.org/livecams/africam/mara-main-crossing" },
    headline: "The river the Great Migration has to get across.",
    looking:
      "The Mara River in the Mara Triangle, the western part of the Maasai Mara. The cameras watch two well-known crossing points, Main Crossing and Fig Tree Crossing. Most of the year it's a quiet river full of crocodiles. From roughly July to October, the wildebeest arrive.",
    watchFor: [
      "Herds bunching up on the bank, sometimes for hours, before the first animal jumps",
      "Nile crocodiles patrolling the water or lying still along the banks",
      "Zebra crossing with the wildebeest, and hippos that were here all along",
    ],
    history:
      "By the late 1990s the Mara Triangle was in bad shape, with broken roads, missing gate revenue and widespread poaching. In 2001 a not-for-profit, the Mara Conservancy, took over running it in partnership with the local council. These cameras went up in May 2026, a joint project of the Conservancy and explore.org.",
    facts: [
      "The Mara River rises on the Mau Escarpment and flows about 395 km to Lake Victoria, crossing from Kenya into Tanzania.",
      "Over 1.2 million wildebeest move between the Serengeti and the Mara each year, along with hundreds of thousands of zebra.",
      "The Mara Triangle covers about 510 km².",
    ],
    sources: [
      { label: "explore.org: Mara Main Crossing cam", url: "https://explore.org/livecams/africam/mara-main-crossing" },
      { label: "Mara Triangle: Our history", url: "https://www.maratriangle.org/history" },
      { label: "Wikipedia: Mara River", url: "https://en.wikipedia.org/wiki/Mara_River" },
    ],
  },
  {
    id: "mpala",
    name: "Mpala Waterhole & Hippo River",
    place: "Mpala Research Centre, Laikipia",
    country: "Kenya",
    lat: 0.29,
    lng: 36.9,
    tz: "Africa/Nairobi",
    // Added Oct 6 2026; both confirmed live by the Data API that day.
    source: { videoIds: ["oORXfTviuCs", "7x5kRo1B84Y"] },
    scout: ["UC-2KSeUU5SMCX6XLRD-AEvw"],
    expect: { title: ["Mpala"] },
    credit: { name: "Mpala Live! · explore.org", url: "https://explore.org/livecams/mpala" },
    headline: "A research station's backyard, where hippos grunt and elephants come to drink.",
    looking:
      "One of two views at Mpala, about 50 km north of the Equator on the Laikipia Plateau, northwest of Mount Kenya. One camera watches a watering hole. The other pans across the hippo pools on the Ewaso Ng'iro River, from the fever trees up to a sandbank nicknamed 'Basking Beach'.",
    watchFor: [
      "Hippos in the pool. Their grunting is the soundtrack here",
      "Reticulated giraffe and the rare Grevy's zebra, both specialties of this region",
      "Elephants, baboons and vervet monkeys coming down to the water",
    ],
    history:
      "Mpala is a working cattle ranch and a wildlife research centre on the same land. The research centre opened in 1994 as a Kenyan-US partnership between the Kenya Wildlife Service, the National Museums of Kenya, the Smithsonian and Princeton. Scientists come here to study how people, livestock and wildlife share the same ground.",
    facts: [
      "The property covers about 48,000 acres.",
      "Hippos make a red-brown skin secretion, sometimes called 'blood sweat', that works as sunscreen and fights infection.",
    ],
    sources: [
      { label: "Princeton: Mpala history and governance", url: "https://international.princeton.edu/mpala-research-centre/about-mpala/mpala-history-governance" },
      { label: "explore.org: Mpala cams", url: "https://explore.org/livecams/mpala" },
      { label: "Nature: Hippo sweat", url: "https://www.nature.com/news/2004/040524/full/news040524-7.html" },
    ],
  },
  {
    id: "djuma",
    name: "Djuma Waterhole",
    place: "Gowrie Dam, Djuma Game Reserve, Sabi Sand",
    country: "South Africa",
    lat: -24.73,
    lng: 31.55,
    tz: "Africa/Johannesburg",
    // Added Oct 6 2026; confirmed live and HD by the Data API that day. iUdDKf9aDUU dropped to
    // standard definition by Nov 28 2026; the stream check auto-found 4xaPISwTpJ8 on the same channel.
    source: { videoIds: ["4xaPISwTpJ8", "iUdDKf9aDUU"] },
    scout: ["@djumacam"],
    night: true,
    expect: { title: ["Djuma"] },
    credit: { name: "Djuma Cam", url: "https://www.djuma.com/djumacam" },
    headline: "The waterhole where live wildlife cams began.",
    looking:
      "Gowrie Dam, a waterhole in Djuma Game Reserve, in the Sabi Sand next to Kruger National Park. The camera runs around the clock and switches to infrared after dark.",
    watchFor: [
      "Leopards, which the Sabi Sand is famous for",
      "Elephant, buffalo and hippo at the water's edge",
      "Hyenas and other night visitors on the infrared picture",
    ],
    history:
      "On 17 August 1998, a small startup called Africam put the first live wildlife webcam on the internet here, with Djuma's owners, Jurie and Pippa Moolman. At first it posted a still JPEG that refreshed every 30 seconds. Within a few months the camera moved to overlook Gowrie Dam, and it has watched the same water ever since.",
    facts: [
      "Djuma is named after the roar of a lion.",
      "The Sabi Sand was formed by its landowners in 1948 and shares an unfenced border with Kruger. The fences between them came down in 1993.",
    ],
    sources: [
      { label: "Djuma: The Djuma Cam story", url: "https://www.djuma.com/about" },
      { label: "Wikipedia: Djuma Game Reserve", url: "https://en.wikipedia.org/wiki/Djuma_Game_Reserve" },
      { label: "Wikipedia: Sabi Sand Game Reserve", url: "https://en.wikipedia.org/wiki/Sabi_Sand_Game_Reserve" },
    ],
  },
  {
    id: "langebaan",
    name: "Langebaan Lagoon",
    place: "Pearly's, Langebaan, West Coast",
    country: "South Africa",
    lat: -33.09,
    lng: 18.03,
    tz: "Africa/Johannesburg",
    // Added Oct 6 2026; confirmed live and HD by the Data API that day.
    source: { videoIds: ["mxEholKv57A"] },
    scout: ["@TableMountainLiveStream"],
    expect: { title: ["Langebaan"] },
    credit: { name: "Table Mountain Live Stream", url: "https://www.youtube.com/@TableMountainLiveStream" },
    headline: "A salt-water lagoon where Arctic shorebirds spend the southern summer.",
    looking:
      "Langebaan Lagoon from the main beach in Langebaan, in front of Pearly's restaurant. The lagoon is about 16 km long and opens into Saldanha Bay to the north. No river flows into it. It's all sea water, and it's protected by West Coast National Park.",
    watchFor: [
      "Kitesurfers on the flat water on windy afternoons",
      "Shorebirds feeding on the sand flats at low tide, mostly in the southern summer",
      "Sunset over the lagoon. Pearly's beach is known for it",
    ],
    history:
      "West Coast National Park was proclaimed in 1985 around the lagoon. In 1995, a set of fossil footprints turned up in the rock at Kraalbaai, across the water. Known as Eve's footprints, they are about 117,000 years old and are among the oldest known tracks of an anatomically modern human. The originals are now in a museum in Cape Town.",
    facts: [
      "The lagoon has been a Ramsar wetland of international importance since 1988.",
      "Its tidal flats can hold up to 55,000 water birds in summer, many of them waders that breed in the Arctic, such as curlew sandpipers and knots.",
    ],
    sources: [
      { label: "Wikipedia: West Coast National Park", url: "https://en.wikipedia.org/wiki/West_Coast_National_Park" },
      { label: "SANParks: West Coast birds", url: "https://www.sanparks.org/parks/west-coast/explore/fauna-flora/birds" },
      { label: "Wikipedia: Langebaan", url: "https://en.wikipedia.org/wiki/Langebaan" },
    ],
  },
  {
    id: "royalcam",
    name: "Royal Albatross Nest",
    place: "Pukekura / Taiaroa Head, Otago Peninsula",
    country: "New Zealand",
    lat: -45.774,
    lng: 170.728,
    tz: "Pacific/Auckland",
    // Added Oct 6 2026; confirmed live and HD by the Data API that day. Older season IDs
    // (LZ5Ja2mHgoA, fDhIv9iBzWk) have ended.
    source: { videoIds: ["Mm_zVDDUeNA"] },
    expect: { title: ["Albatross", "RoyalCam"] },
    credit: { name: "NZ Department of Conservation · Cornell Lab", url: "https://www.allaboutbirds.org/cams/royal-albatross/" },
    headline: "One albatross nest, on the only mainland colony of great albatrosses.",
    looking:
      "A northern royal albatross nest at the tip of the Otago Peninsula, near Dunedin. The cam follows one nest each season, with a new pair every year. Chicks fly in September, and the next egg comes around November, so between seasons you may see an empty nest and no bird at all.",
    watchFor: [
      "A parent landing after days at sea. With 3-metre wings, landings are not always graceful",
      "The adults swapping turns on the egg, or flying in to feed the chick",
      "The chick in its fluffy white down, sitting out the wind and rain alone",
    ],
    history:
      "The first albatross egg here was found in 1919. Chicks kept dying until 1938, when the ornithologist Lance Richdale camped beside one nest to protect it. On 22 September 1938 he watched that chick fly, the first known to leave the headland. The Department of Conservation set up the cam in 2016, and the Cornell Lab of Ornithology joined in 2019.",
    facts: [
      "Northern royal albatrosses breed only in New Zealand and are listed as Endangered.",
      "A pair raises one chick every two years. After a chick leaves, the parents spend a year at sea.",
      "The colony had raised 500 chicks by 2007.",
    ],
    sources: [
      { label: "Cornell Lab: Royal Albatross Cam", url: "https://www.allaboutbirds.org/cams/royal-albatross/" },
      { label: "DOC: Royal albatross/toroa", url: "https://www.doc.govt.nz/nature/native-animals/birds/birds-a-z/albatrosses/royal-albatross-toroa/" },
      { label: "Wikipedia: Taiaroa Head", url: "https://en.wikipedia.org/wiki/Taiaroa_Head" },
    ],
  },
  {
    id: "elkrefuge",
    name: "National Elk Refuge",
    place: "Jackson, Wyoming",
    country: "United States",
    lat: 43.51,
    lng: -110.75,
    tz: "America/Denver",
    // Added Oct 6 2026; both confirmed live and HD by the Data API that day. Two SeeJH cams:
    // National Museum of Wildlife Art, and Flat Creek Inn.
    source: { videoIds: ["_2rvoH5oDcg", "kIZp6fUSpS0"] },
    scout: ["@Seejh"],
    expect: { title: ["Elk Refuge"] },
    credit: { name: "SeeJH", url: "https://www.youtube.com/@Seejh" },
    headline: "Where thousands of elk come down from the mountains to spend the winter.",
    looking:
      "The grasslands and marshes of the National Elk Refuge, just north of the town of Jackson. One camera is at the National Museum of Wildlife Art, on a butte above the refuge. The other is at the Flat Creek Inn. Elk come down after the first big snows and are easiest to see from mid-December to early April. In summer and fall the meadows can look empty.",
    watchFor: [
      "Elk herds spread across the snow in winter",
      "Horse-drawn sleighs taking visitors out among the elk, mid-December to early April",
      "Bison, and trumpeter swans on Flat Creek",
    ],
    history:
      "Ranches and fences had cut the elk off from their old winter range. In the hard winters of 1909 to 1911, thousands starved. Locals raised money for hay, and the photographer Stephen Leek sent his pictures of dead and starving elk to newspapers and magazines. In 1912, Congress set aside $45,000 and created the refuge.",
    facts: [
      "The refuge covers about 24,700 acres and holds around 7,500 elk in an average winter.",
      "Male elk shed their antlers here every spring. Since 1967, Boy Scouts have collected them for an auction in Jackson, and most of the money goes back to the refuge.",
    ],
    sources: [
      { label: "USFWS: National Elk Refuge", url: "https://www.fws.gov/refuge/national-elk/about-us" },
      { label: "Wikipedia: National Elk Refuge", url: "https://en.wikipedia.org/wiki/National_Elk_Refuge" },
      { label: "Jackson Hole History: Elk Refuge 1912-2012", url: "https://jacksonholehistory.org/national-elk-refuge-1912-2012/" },
    ],
  },
  {
    id: "montereybay",
    name: "Monterey Bay",
    place: "Monterey Bay Aquarium decks, Cannery Row",
    country: "United States",
    lat: 36.6183,
    lng: -121.9018,
    tz: "America/Los_Angeles",
    // Added Oct 6 2026; confirmed live and HD by the Data API that day.
    source: { videoIds: ["fVa6-zCBR7A"] },
    scout: ["UCnM5iMGiKsZg-iOlIO2ZkdQ"],
    expect: { title: ["Monterey Bay Cam"] },
    credit: { name: "Monterey Bay Aquarium", url: "https://www.montereybayaquarium.org/cams-videos/live-cams/monterey-bay-cam" },
    headline: "The open water outside the aquarium, with whoever happens to swim by.",
    looking:
      "Monterey Bay from the aquarium's ocean-view decks on Cannery Row. This is the real bay, not a tank. Sea otters and harbor seals live here all year, and the water belongs to a national marine sanctuary.",
    watchFor: [
      "Sea otters floating on their backs, often wrapped in kelp",
      "A harbor seal's head popping up out of the water",
      "Humpback whales, sometimes, from late April to early December",
    ],
    history:
      "In the early 1940s, more than 30 canneries and reduction plants lined this street. Then the sardines crashed, and the canneries shut one by one. The last one closed in 1973. In 1958, Ocean View Avenue was officially renamed Cannery Row, after John Steinbeck's 1945 novel. The bay became a national marine sanctuary on September 18, 1992.",
    facts: [
      "Out in the bay, Monterey Canyon cuts down as deep as the Grand Canyon. It's the largest submarine canyon on the West Coast of North America.",
      "Sea otters were thought to be gone from California until 1938, when about 50 turned up off Big Sur. Every southern sea otter alive today descends from that group.",
    ],
    sources: [
      { label: "Wikipedia: Cannery Row", url: "https://en.wikipedia.org/wiki/Cannery_Row" },
      { label: "Wikipedia: Monterey Bay National Marine Sanctuary", url: "https://en.wikipedia.org/wiki/Monterey_Bay_National_Marine_Sanctuary" },
      { label: "Wikipedia: Monterey Canyon", url: "https://en.wikipedia.org/wiki/Monterey_Canyon" },
      { label: "USFWS: The southern sea otter's return", url: "https://www.fws.gov/story/2022-07/second-chances-southern-sea-otters-return-ecological-relevance" },
    ],
  },
  {
    id: "aquinnah-cliffs",
    name: "Aquinnah Cliffs and Gay Head Lighthouse",
    place: "Aquinnah (Gay Head), Martha's Vineyard, Massachusetts",
    country: "United States",
    lat: 41.3489,
    lng: -70.835,
    tz: "America/New_York",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["Vm3GvGSZJlg"] },
    expect: { title: ["Aquinnah", "Gay Head"] },
    credit: { name: "Go Martha's Vineyard (GOMV)", url: "https://gomarthasvineyard.com/webcams" },
    headline: "Multicolored clay cliffs and a brick lighthouse at the far western tip of Martha's Vineyard.",
    looking:
      "A view of the Gay Head Light and the striped clay cliffs of Aquinnah, on the westernmost point of the island. The camera looks down from high above, with the lighthouse near the cliff edge.",
    watchFor: [
      "Warm cliff colors in the last hour before sunset",
      "Fog rolling over the Vineyard Sound side in summer mornings",
      "Lighthouse beam coming on at dusk",
    ],
    history:
      "Congress authorized a lighthouse here in 1798 and the first light went into service in 1799, to warn ships off a dangerous ledge called Devil's Bridge. The current brick tower dates from the 1850s and was moved inland in 2015 because the cliffs were eroding beneath it. The cliffs are a National Natural Landmark and are held in trust for the Wampanoag Tribe of Aquinnah.",
    facts: [
      "Gay Head Light is the only lighthouse noted for a history of Native American keepers",
      "The cliffs were named Dover Cliff by an explorer in 1602, and later Gay Head for their bright colors",
      "The tower was moved back 135 feet in 2015 (sources differ slightly on details of the move)",
    ],
    sources: [
      { label: "Gay Head Light (Wikipedia)", url: "https://en.wikipedia.org/wiki/Gay_Head_Light" },
      { label: "Gay Head Lighthouse (US Coast Guard history)", url: "https://www.history.uscg.mil/Browse-by-Topic/Assets/Land/All/Article/1927060/gay-head-lighthouse/" },
      { label: "GOMV webcams", url: "https://gomarthasvineyard.com/webcams" },
    ],
  },
  {
    id: "edgartown-harbor",
    name: "Edgartown Harbor and Lighthouse",
    place: "Edgartown Harbor and Katama Bay, Martha's Vineyard, Massachusetts",
    country: "United States",
    lat: 41.3912,
    lng: -70.5029,
    tz: "America/New_York",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["FoAvYeGRjU4"] },
    expect: { title: ["Edgartown", "Harbor"] },
    credit: { name: "Go Martha's Vineyard (GOMV)", url: "https://gomarthasvineyard.com/webcams" },
    headline: "Sailboats and ferries crossing Edgartown Harbor, with the white lighthouse at the entrance.",
    looking:
      "A view over the busy inner harbor of Edgartown with moored boats and blue water, aimed toward the harbor entrance and lighthouse. GOMV's own pages say the Edgartown cams stream from the Old Sculpin Gallery, so the camera likely sits on the waterfront there.",
    watchFor: [
      "Chappaquiddick on-demand ferry crossing",
      "Sailboat traffic on summer afternoons",
      "Calm, glassy water at dawn",
    ],
    history:
      "Congress funded a first light at the Point of Flats in 1828, a wooden house on pilings. The present cast-iron tower replaced it, reportedly moved from Ipswich in 1939 (sources differ on its origin and date). The light was slated for destruction in the early 1980s but was saved, and the town of Edgartown received ownership in 2014.",
    facts: [
      "Edgartown Harbor Light is one of five lighthouses on Martha's Vineyard",
      "Sand has built up a beach around the causeway to the tower since 1939",
      "It remains an active aid to navigation",
    ],
    sources: [
      { label: "Edgartown Harbor Light (Wikipedia)", url: "https://en.wikipedia.org/wiki/Edgartown_Harbor_Light" },
      { label: "Edgartown Harbor Lighthouse (US Coast Guard history)", url: "https://www.history.uscg.mil/Browse-by-Topic/Assets/Land/All/Article/1915891/edgartown-harbor-lighthouse/" },
      { label: "GOMV Edgartown Harbor Katama Bay webcam", url: "https://gomarthasvineyard.com/webcams/edgartown-harbor-katama-bay-webcam" },
    ],
  },
  {
    id: "banzai-pipeline",
    name: "Banzai Pipeline",
    place: "Ehukai Beach Park, Pupukea, North Shore, Oahu, Hawaii",
    country: "United States",
    lat: 21.665,
    lng: -158.0511,
    tz: "Pacific/Honolulu",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["Fp7l8XASb9Y"] },
    expect: { title: ["Pipeline", "Banzai"] },
    credit: { name: "explore.org", url: "https://explore.org" },
    headline: "One of the most famous waves on Earth, breaking over shallow reef off Oahu's North Shore.",
    looking:
      "A close view of the Pipeline lineup off Ehukai Beach Park, with surfers paddling for barrels. Listings say it covers Pipeline and Backdoor.",
    watchFor: [
      "Big winter swells, roughly November to February",
      "Early morning, before onshore wind picks up",
      "Surfers lining up on the three reefs as swell size grows",
    ],
    history:
      "Pipeline is a reef break off Ehukai Beach Park in Pupukea on Oahu's North Shore. It has three reefs that activate as swells increase, and winter waves average around 10 feet and can top 25 feet. It is a long-standing center of competitive surfing.",
    facts: [
      "Pipeline has three reefs that switch on with swell size",
      "Winter waves can exceed 25 feet",
      "Ehukai Beach Park has lifeguards and free parking",
    ],
    sources: [
      { label: "Banzai Pipeline (Wikipedia)", url: "https://en.wikipedia.org/wiki/Banzai_Pipeline" },
      { label: "Ehukai Beach Park (GoHawaii)", url: "https://www.gohawaii.com/es/islands/oahu/things-to-do/beaches/ehukai-beach-park-banzai-pipeline" },
    ],
  },
  {
    id: "santa-monica-pier",
    name: "Santa Monica Beach and Pier",
    place: "Santa Monica, California",
    country: "United States",
    lat: 34.0092,
    lng: -118.4973,
    tz: "America/Los_Angeles",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["v97JpT3ZA0w"] },
    expect: { title: ["Santa Monica"] },
    credit: { name: "explore.org", url: "https://explore.org" },
    headline: "Sunset light over the Santa Monica Pier and its lit Ferris wheel.",
    looking:
      "A view west over the beach to the pier and the Pacific Park Ferris wheel. Explore's blog says the Santa Monica Beach Cam overlooks the pier and pans, and a Santa Monica Daily Press piece places the camera at the Hotel Shangri-La.",
    watchFor: [
      "Sunset, when the wheel lights come on",
      "Early morning surf and low sun",
      "Clear winter days with views toward Malibu",
    ],
    history:
      "Pacific Park opened on the pier in 1996, the first amusement park there since the 1930s. Its Ferris wheel was replaced in 2008 and its lighting upgraded to LEDs, then upgraded again in 2016 to 174,000 LEDs.",
    facts: [
      "Pacific Park opened May 26, 1996",
      "The original Pacific Wheel was billed as the first solar-powered Ferris wheel (1998)",
      "The wheel now uses 174,000 LEDs",
    ],
    sources: [
      { label: "History of the Santa Monica Pier (Pacific Park)", url: "https://pacpark.com/history-of-the-santa-monica-pier/" },
      { label: "Explore.org live cams showcase Santa Monica (SMDP)", url: "https://smdp.com/explore-org-live-cams-showcase-santa-monicas-sunsets-other-wonders/" },
    ],
  },
  {
    id: "key-west-harbor",
    name: "Key West Harbor",
    place: "Key West, Florida Keys",
    country: "United States",
    lat: 24.56,
    lng: -81.807,
    tz: "America/New_York",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["iHJbTrQSZys"] },
    expect: { title: ["Key West"] },
    credit: { name: "PTZtv", url: "https://ptztv.com" },
    headline: "Sunset over the harbor at the end of the Florida Keys, with palms against a red sky.",
    looking:
      "A harbor-side view of Key West water with palms, framed for sunsets. The exact vantage point is not confirmed.",
    watchFor: [
      "Sunset, the town's daily ritual",
      "Boat and cruise ship traffic in the harbor",
      "Afterglow colors for 20 minutes after the sun drops",
    ],
    history:
      "Key West is the southernmost city in the continental United States. A Roku listing describes PTZtv's Key West feed as a daily sunset show, but I found no sourced history of the camera itself.",
    facts: [
      "PTZtv streams webcams from beaches, seaports, airports and points of interest",
      "Its Key West feed is described as a sunset show (Roku listing, January 2020)",
    ],
    sources: [
      { label: "PTZtv Roku channel listing", url: "https://rokuguide.com/node/20580" },
      { label: "Key West webcams (Windfinder)", url: "https://www.windfinder.com/webcams/key_west_naval_base" },
    ],
  },
  {
    id: "white-bay-soggy-dollar",
    name: "White Bay Beach, Soggy Dollar Bar",
    place: "White Bay, Jost Van Dyke, British Virgin Islands",
    country: "British Virgin Islands",
    lat: 18.443,
    lng: -64.751,
    tz: "America/Tortola",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["V_I168MM-ik"] },
    expect: { title: ["White Bay", "Soggy Dollar"] },
    credit: { name: "Soggy Dollar Bar", url: "https://www.soggydollar.com" },
    headline: "Turquoise water, anchored yachts and palms at the beach bar that gave the world the Painkiller.",
    looking:
      "A view out over White Bay with yachts at anchor and palm trees framing the water. A 2020 listing describes the camera as set between two palms looking over the bay.",
    watchFor: [
      "Yachts arriving and anchoring through the afternoon",
      "Swimmers wading ashore, the origin of the bar's name",
      "Midday light for the brightest turquoise",
    ],
    history:
      "The bar started around 1970 on a beach with no road or dock, so visitors anchored and swam in, and the wet dollar bills gave it its name. The Painkiller cocktail was created here in the 1970s, though who invented it is disputed. Hurricane Irma destroyed the bar and hotel in 2017. The bar reopened that New Year's Eve, and the Sandcastle Hotel reopened in 2023.",
    facts: [
      "The Painkiller was created here in the 1970s",
      "Hurricane Irma damaged it in 2017",
      "The bar has no dock; guests traditionally swim from anchored boats",
    ],
    sources: [
      { label: "Soggy Dollar about page", url: "https://www.soggydollar.com/about" },
      { label: "Painkiller (cocktail) (Wikipedia)", url: "https://en.wikipedia.org/wiki/Painkiller_(cocktail)" },
      { label: "Soggy Dollar Bar (Noonsite)", url: "https://www.noonsite.com/business/soggy-dollar-bar/" },
    ],
  },
  {
    id: "farallon-islands",
    name: "Farallon Islands",
    place: "Southeast Farallon Island, off San Francisco, California",
    country: "United States",
    lat: 37.6987,
    lng: -123.001,
    tz: "America/Los_Angeles",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["fHb0eB9RUgA"] },
    expect: { title: ["Farallon"] },
    credit: { name: "California Academy of Sciences", url: "https://www.calacademy.org/farallones" },
    headline: "Seabirds, seals and surf on a protected island 30 miles off San Francisco.",
    looking:
      "A camera mounted on the lighthouse on Southeast Farallon Island, showing rocks, surf and wildlife. The Academy page says it is the only camera on the islands, with a choice of views.",
    watchFor: [
      "Seabird colonies in spring and summer",
      "Elephant seals and sea lions on the rocks",
      "Calm, clear mornings for the sharpest view",
    ],
    history:
      "The lighthouse on Southeast Farallon was first lit in 1855 and was automated in 1972. The islands became a National Wildlife Refuge in 1909, after egg collecting for the San Francisco market had hit the seabird colonies hard. The camera was launched around 2009 and runs jointly with Point Blue Conservation Science and the US Fish and Wildlife Service.",
    facts: [
      "The islands are closed to the public",
      "They hold the largest seabird nesting colony south of Alaska",
      "Point Blue biologists live in the old keepers' duplexes",
    ],
    sources: [
      { label: "Farallones webcam (California Academy of Sciences)", url: "https://www.calacademy.org/farallones" },
      { label: "Farallon Island Light (Wikipedia)", url: "https://en.wikipedia.org/wiki/Farallon_Island_Light" },
      { label: "Farallon webcam launch (US Fish and Wildlife Service)", url: "https://fws.gov/story/2009-07/web-cam-provides-real-time-access-national-wildlife-refuge-known-californias" },
    ],
  },
  {
    id: "sitka-harbor",
    name: "Sitka Harbor",
    place: "Sitka, Baranof Island, Alaska",
    country: "United States",
    lat: 57.05,
    lng: -135.34,
    tz: "America/Sitka",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["sF5hFDGN20Y"] },
    expect: { title: ["Sitka"] },
    credit: { name: "EarthCam", url: "https://www.earthcam.com/usa/alaska/sitka" },
    headline: "Fishing boats and forested mountains on Sitka's harbor in Southeast Alaska.",
    looking:
      "A harbor view with mountains behind and soft light. A cached copy of EarthCam's Sitka page shows a camera over Crescent Bay, but I cannot confirm this stream uses that vantage.",
    watchFor: [
      "Fishing boats coming and going",
      "Low cloud lifting off the mountains",
      "Long summer evenings with soft light",
    ],
    history:
      "Sitka is a fishing town on Baranof Island. EarthCam's page calls it famous for commercial and recreational fishing. Mount Edgecumbe, a young volcano on Kruzof Island about 24 miles west, lies across Sitka Sound.",
    facts: [
      "Mount Edgecumbe stands 3,201 feet on Kruzof Island",
      "The volcano lies roughly 24 miles west of Sitka",
    ],
    sources: [
      { label: "EarthCam Sitka", url: "https://earthcam.com/usa/alaska/sitka" },
      { label: "Edgecumbe volcano (USGS)", url: "https://www.usgs.gov/media/images/edgecumbe-volcano-seen-sitka-alaska" },
    ],
  },
  {
    id: "mendenhall-glacier",
    name: "Mendenhall Glacier and Mendenhall Lake",
    place: "Mendenhall Glacier, Juneau, Alaska",
    country: "United States",
    lat: 58.43,
    lng: -134.54,
    tz: "America/Juneau",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["jJI5w_RVGtQ"] },
    expect: { title: ["Mendenhall", "Glacier"] },
    credit: { name: "explore.org with Tongass National Forest (stream re-posted by an Explore channel)", url: "https://explore.org/livecams/tongass-national-forest/tongass-mendenhall-glacier" },
    headline: "A retreating Alaskan glacier and its lake, watched from the Tongass National Forest.",
    looking:
      "A view of Mendenhall Glacier across Mendenhall Lake, with mountains behind. The camera is part of explore.org's Tongass Mendenhall Glacier cam, in the national forest near Juneau. The exact position is not confirmed.",
    watchFor: [
      "Icebergs and ice floating on the lake",
      "Clear, low light in the long summer evenings",
      "Mountain goats on the cliffs near the glacier, if the title is right (not confirmed)",
    ],
    history:
      "Mendenhall Lake formed as the glacier pulled back, and Wikipedia gives a retreat of about 1.75 miles since 1929. Retreat sped up in the 2000s, and a November 2025 KTOO report said the glacier has now left the lake. The Forest Service runs the nearby visitor center and other wildlife cams.",
    facts: [
      "The glacier has retreated about 1.75 miles (2.82 km) since 1929, per Wikipedia",
      "Between 1998 and 2020, ice on the lake vanished at about 148 feet a year, against about 56 feet a year for ice on bedrock",
      "A November 2025 report said the glacier had officially receded out of Mendenhall Lake",
    ],
    sources: [
      { label: "explore.org, Tongass Mendenhall Glacier", url: "https://explore.org/livecams/tongass-national-forest/tongass-mendenhall-glacier" },
      { label: "Mendenhall Glacier (Wikipedia)", url: "https://en.wikipedia.org/wiki/Mendenhall_Glacier" },
      { label: "KTOO, Mendenhall Glacier has receded from the lake", url: "https://www.ktoo.org/2025/11/25/mendenhall-glacier-has-officially-receded-from-mendenhall-lake/" },
    ],
  },
  {
    id: "brooklyn-bridge-earthcam",
    name: "Brooklyn Bridge and Manhattan Bridge",
    place: "East River, Brooklyn Bridge, New York City",
    country: "United States",
    lat: 40.7061,
    lng: -73.9969,
    tz: "America/New_York",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["tErYxn2UM5Y"] },
    expect: { title: ["Brooklyn Bridge"] },
    credit: { name: "EarthCam", url: "https://www.earthcam.com/usa/newyork/brooklynbridge/" },
    headline: "Two East River bridges and the Manhattan skyline from a high vantage point.",
    looking:
      "A high view taking in the Brooklyn Bridge and the Manhattan Bridge beyond, with the city around them. EarthCam runs more than one Brooklyn Bridge camera, so the exact position of this one is not confirmed.",
    watchFor: [
      "Evening light as the bridge lamps come on",
      "Ferries and boats on the East River",
      "Clear days after rain, when the skyline is sharpest",
    ],
    history:
      "The Brooklyn Bridge opened on May 24, 1883, as the first fixed crossing of the East River, and was then the longest suspension bridge in the world with a main span of 1,595.5 feet. The Manhattan Bridge opened in 1909 just upriver. EarthCam, a webcam company, hosts the feed.",
    facts: [
      "Brooklyn Bridge main span is 1,595.5 feet (486.3 m), total length with approaches 6,016 feet",
      "It was designated a National Historic Landmark in 1964",
      "The Manhattan Bridge first opened to traffic in 1909",
    ],
    sources: [
      { label: "EarthCam Brooklyn Bridge cam", url: "https://earthcam.com/usa/newyork/brooklynbridge" },
      { label: "Brooklyn Bridge (Wikipedia)", url: "https://en.wikipedia.org/wiki/Brooklyn_Bridge" },
      { label: "EarthCam (Wikipedia)", url: "https://en.wikipedia.org/wiki/EarthCam" },
    ],
  },
  {
    id: "statue-of-liberty-earthcam",
    name: "Statue of Liberty at Sunset",
    place: "Liberty Island, New York Harbor",
    country: "United States",
    lat: 40.6892,
    lng: -74.0445,
    tz: "America/New_York",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["o5Ie_LpZ9uk"] },
    expect: { title: ["Statue of Liberty"] },
    credit: { name: "EarthCam", url: "https://www.earthcam.com/press/press-details.php?id=460" },
    headline: "Lady Liberty on her island in New York Harbor, best at sunrise or sunset.",
    looking:
      "A view of the Statue of Liberty across the harbor, at its best as a silhouette against a sunset sky. EarthCam runs several Statue cams (torch, crown, harbor), and one source says the main Statue cam looks from Brooklyn, but the exact spot is not confirmed.",
    watchFor: [
      "Sunset silhouettes, usually the best light of the day",
      "Ferries running to Liberty and Ellis Islands",
      "Floodlights on the statue after dark",
    ],
    history:
      "The statue was dedicated on October 28, 1886, and stands on Liberty Island. EarthCam donated camera equipment to the National Park Service, which includes torch and crown views. The torch has been closed to visitors since 1916. The cams later moved from HD to 4K.",
    facts: [
      "The copper statue is 151 feet 1 inch tall, and 305 feet 1 inch from ground to torch including the pedestal",
      "It was dedicated on October 28, 1886",
      "The torch has been closed to the public since 1916",
    ],
    sources: [
      { label: "Statue of Liberty (Wikipedia)", url: "https://en.wikipedia.org/wiki/Statue_of_Liberty" },
      { label: "EarthCam press release", url: "https://www.earthcam.com/press/press-details.php?id=460" },
      { label: "DNAinfo, new Statue of Liberty torch cams", url: "https://www.dnainfo.com/new-york/20111024/downtown/new-statue-of-liberty-torch-cams-offer-stunning-city-views" },
    ],
  },
  {
    id: "siesta-key-beach",
    name: "Siesta Key Beach",
    place: "Siesta Beach, Siesta Key, Sarasota, Florida",
    country: "United States",
    lat: 27.2663,
    lng: -82.546,
    tz: "America/New_York",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["NLhxcyzXQxM"] },
    expect: { title: ["Siesta Key", "Siesta"] },
    credit: { name: "Siesta Beach Live (channel; Sarasota County also lists a Siesta Key beach cam)", url: "https://www.visitsarasota.com/siesta-key-beach-cam" },
    headline: "White quartz sand, Gulf surf and lifeguard towers on a famous Florida beach.",
    looking:
      "A beach-level view of the pale sand and blue Gulf water, with lifeguard stations visible. The Siesta Key Chamber notes four lifeguard stations and lifeguards on duty seven days a week.",
    watchFor: [
      "Sunset over the Gulf, the main event each evening",
      "Bright white sand in midday sun",
      "Busy weekends and spring break crowds",
    ],
    history:
      "The island's name began to be used shortly after 1907, from a residential development on its north side, and was made official in 1952. Sarasota County bought the beach property in 1954 for a public beach, and began restoring dunes in 1983. The sand is about 99 percent quartz, carried by rivers from the southern Appalachians over millennia.",
    facts: [
      "Sand is about 99 percent quartz (Wikipedia), traced to the southern Appalachians by a county marker",
      "The county bought the beach in 1954",
      "Lifeguards are on duty seven days a week",
    ],
    sources: [
      { label: "Siesta Beach (Wikipedia)", url: "https://en.wikipedia.org/wiki/Siesta_Beach" },
      { label: "Visit Sarasota, Siesta Key Beach Cam", url: "https://www.visitsarasota.com/siesta-key-beach-cam" },
      { label: "Historical Marker Database, Siesta Beach", url: "https://www.hmdb.org/m.asp?m=146239" },
    ],
  },
  {
    id: "bokeelia-pier-sunset",
    name: "Bokeelia Pier Sunset",
    place: "Bokeelia, northern tip of Pine Island, Florida",
    country: "United States",
    lat: 26.715,
    lng: -82.15,
    tz: "America/New_York",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["1yGtTaJ33jY"] },
    expect: { title: ["Bokeelia"] },
    credit: { name: "Cape Weather", url: "https://www.youtube.com/watch?v=1yGtTaJ33jY" },
    headline: "Sunsets over a Gulf-side fishing pier at the quiet north end of Pine Island.",
    looking:
      "A pan-tilt-zoom camera that swings toward the pier and palms at sunrise and sunset. At sunset the pier and a palm stand in silhouette against the sky. The exact camera spot is not confirmed.",
    watchFor: [
      "Sunset color, usually the best minutes of the day",
      "Pelicans and fishing boats near the pier",
      "Calm mornings for sunrise views",
    ],
    history:
      "Bokeelia sits at the northern tip of Pine Island in Lee County, and the Calusa lived on the island for over 2,000 years. Settlers arrived from 1873, and Bokeelia's first post office opened in a store in 1904. The century-old pier has been damaged repeatedly, including by Hurricanes Helene and Milton.",
    facts: [
      "Bokeelia had a 2020 population of 1,855",
      "In 1906 its tiny post office was known as the smallest in the nation",
      "The Bokeelia fishing pier was damaged by Hurricanes Helene and Milton",
    ],
    sources: [
      { label: "Bokeelia, Florida (Wikipedia)", url: "https://en.wikipedia.org/wiki/Bokeelia,_Florida" },
      { label: "Museum of the Islands, Bokeelia's first post office", url: "https://www.museumoftheislands.com/bokeelias-first-post-office/" },
      { label: "Visit Fort Myers, Bokeelia Fishing Pier", url: "https://www.visitfortmyers.com/listing/bokeelia-fishing-pier/37760" },
    ],
  },
  {
    id: "wailea-beach-marriott",
    name: "Wailea Beach and Shoreline",
    place: "Wailea, Maui",
    country: "United States (Hawaii)",
    lat: 20.6879,
    lng: -156.4417,
    tz: "Pacific/Honolulu",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["GL_2CrLwSDA"] },
    expect: { title: ["Wailea", "Maui"] },
    credit: { name: "Ozolio Live (at Wailea Beach Resort Marriott)", url: "https://www.youtube.com/watch?v=GL_2CrLwSDA" },
    headline: "Palms, blue sea and Maui sun from the Wailea shoreline.",
    looking:
      "A resort camera on the Wailea Beach Resort Marriott looks out over palms and the blue Pacific. The resort sits on a rocky stretch of shoreline next to Ulua Beach, so the view is of a tropical coast with sandy coves nearby.",
    watchFor: [
      "Morning light, when the sea is calmest",
      "Humpback whale spouts offshore in winter (roughly December to April)",
      "Late afternoon sun on the palms",
    ],
    history:
      "The resort opened in the 1970s (one guide says 1976 as the Intercontinental) and later ran under Outrigger before becoming a Marriott in 2003, according to travel sources. A reported $100 million renovation reopened it in December 2016.",
    facts: [
      "Sources report a $100 million renovation that debuted December 24, 2016, with 547 redesigned rooms and suites.",
      "The resort is next to Ulua Beach on a rocky shoreline.",
    ],
    sources: [
      { label: "Wailea Beach Resort Marriott (Maui Hawaii guide)", url: "https://www.mauihawaii.org/hotels-condos/wailea-marriott/" },
      { label: "TravelAge West, Marriott makeover in Maui", url: "https://www.travelagewest.com/Travel/Hotels/Marriott-Makeover-in-Maui" },
    ],
  },
  {
    id: "sheraton-kauai-poipu",
    name: "Poipu Shore at the Sheraton Kauai",
    place: "Poipu, south shore of Kauai",
    country: "United States (Hawaii)",
    lat: 21.8765,
    lng: -159.458,
    tz: "Pacific/Honolulu",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["tuj4OvU6UZI"] },
    expect: { title: ["Kauai", "Sheraton"] },
    credit: { name: "Ozolio Plus (at Sheraton Kauai Resort)", url: "https://www.youtube.com/watch?v=tuj4OvU6UZI" },
    headline: "A palm-lined Kauai cove and blue water on the sunny south shore.",
    looking:
      "A camera at the Sheraton Kauai Resort looks over the resort's oceanfront on Poipu's shoreline, with palms framing blue water. The south shore is Kauai's driest and sunniest side.",
    watchFor: [
      "Surf breaking on the rocks after south swells in summer",
      "Morning light on the water",
      "Monk seals or turtles occasionally resting on nearby beaches (not guaranteed)",
    ],
    history:
      "The Sheraton Kauai sits on about 18 to 20 acres at Poipu Beach. Starwood Hotels bought the property for about $40 million on March 3, 2004, having managed it for its previous owner, Obayashi Corporation.",
    facts: [
      "Starwood closed on the purchase of the resort on March 3, 2004 for about $40 million.",
      "Sources give room counts between 391 and 413.",
    ],
    sources: [
      { label: "Globest, Starwood buys island hotel for $40M", url: "https://www.globest.com/2004/03/08/starwood-buys-island-hotel-for-40m" },
      { label: "Sheraton Kauai Resort (Travelocity)", url: "https://www.travelocity.com/Kauai-Island-Hotels-Sheraton-Kauai-Resort.h3693.Hotel-Information" },
    ],
  },
  {
    id: "scrub-island-bvi",
    name: "Scrub Island Marina",
    place: "Scrub Island, off Tortola, British Virgin Islands",
    country: "British Virgin Islands",
    lat: 18.4515,
    lng: -64.428,
    tz: "America/Tortola",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["t55kv94nEzc"] },
    expect: { title: ["Scrub Island", "Virgin"] },
    credit: { name: "EarthCam (with Scrub Island Resort, Spa & Marina)", url: "https://earthcam.com/world/britishvirginislands/tortola" },
    headline: "Clear water, a busy marina and green BVI hills on a bright day.",
    looking:
      "An EarthCam camera at Scrub Island Resort, Spa & Marina looks over the 55-slip marina, with turquoise water and hills beyond. The island lies about 1.5 miles off Tortola.",
    watchFor: [
      "Yachts arriving and docking, especially in the winter charter season",
      "Sailboats crossing the channel toward Tortola",
      "Squalls passing in the afternoon",
    ],
    history:
      "Local legend says the island was named for pirates who anchored to scrub barnacles off their hulls. Gene Tonkonogy bought it in 1956, and the current resort opened in July 2010. Hurricane Irma damaged it in 2017, and the resort reopened in October 2018.",
    facts: [
      "The marina has 55 slips, five able to take superyachts up to 48 metres.",
      "The resort was the Caribbean's first Autograph Collection member before returning to independent status.",
    ],
    sources: [
      { label: "EarthCam Tortola", url: "https://earthcam.com/world/britishvirginislands/tortola" },
      { label: "Scrub Island Resort Facts", url: "https://www.scrubisland.com/resort-facts/" },
      { label: "Superyachts.com, Scrub Island", url: "https://www.superyachts.com/lifestyle/story/walk-in-the-footsteps-of-columbus-at-scrub-island-resort,-spa-and-marina-4445/" },
    ],
  },
  {
    id: "ushuaia-beagle-channel",
    name: "Ushuaia and the Martial Range",
    place: "Ushuaia, Tierra del Fuego",
    country: "Argentina",
    lat: -54.8019,
    lng: -68.303,
    tz: "America/Argentina/Ushuaia",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["FKu3uOfk3qY"] },
    expect: { title: ["Ushuaia"] },
    credit: { name: "Tierra del Fuego Live", url: "https://www.youtube.com/watch?v=FKu3uOfk3qY" },
    headline: "Alpenglow on the peaks above the southernmost city in the world.",
    looking:
      "A city camera looks across Ushuaia toward the Martial mountains, with the Beagle Channel on the other side of town. The title (Camaras Ushuaia) suggests a set of cameras, so the view may change.",
    watchFor: [
      "Alpenglow on the peaks at sunrise and sunset",
      "Cruise and expedition ships at the pier, especially in the southern summer",
      "Fast-moving weather: snow dusting the ridges even in summer",
    ],
    history:
      "Ushuaia was founded on 12 October 1884 by Augusto Lasserre. It is the capital of Tierra del Fuego and a main gateway for Antarctic voyages. It is commonly called the southernmost city in the world, a title contested by Puerto Williams across the channel in Chile.",
    facts: [
      "Ushuaia sits between the Martial range to the north and the Beagle Channel to the south.",
      "It is one of five internationally recognized Antarctic gateway cities.",
    ],
    sources: [
      { label: "ESA, Ushuaia, Argentina", url: "https://earth.esa.int/web/earth-watching/image-of-the-week/content/-/article/ushuaia-argentina" },
      { label: "Silversea, Ushuaia", url: "https://www.silversea.com/blog/destinations/south-america/cruise-to-the-end-of-the-world-exploring-ushuaias-remarkable-landscape" },
    ],
  },
  {
    id: "boteti-river-zebra",
    name: "Boteti River Zebra Migration",
    place: "Boteti River, Makgadikgadi region",
    country: "Botswana",
    lat: -20.4,
    lng: 24.4,
    tz: "Africa/Gaborone",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["7hKbyXxWT2k"] },
    night: true,
    expect: { title: ["Boteti", "Zebra"] },
    credit: { name: "Africam, with explore.org and Meno a Kwena (Natural Selection)", url: "https://africam.com/new-camera-alert-meno-a-kwena/" },
    headline: "Zebra, elephants and wildebeest come to drink at the Boteti River.",
    looking:
      "A camera on the banks of the Boteti River in the Makgadikgadi region watches animals coming to the water, with zebra herds and elephants in frame. Explorersweb notes its soundscape is a highlight.",
    watchFor: [
      "Zebra herds arriving to drink, strongest when the river holds water",
      "Elephants at the water in the dry season",
      "Dawn and dusk, when activity peaks",
    ],
    history:
      "Zebras move between the Makgadikgadi Pans and the Boteti River in search of water and grazing, a round trip of about 580 km in the Okavango-linked population. Fences from the 1950s disrupted the route. Africam announced this camera on July 18, 2025, in partnership with Meno a Kwena.",
    facts: [
      "Africam says up to 30,000 zebra and wildebeest cross the plains in search of water.",
      "The Boteti sometimes stops flowing and holds only pools, depending on water leaving the Okavango Delta.",
    ],
    sources: [
      { label: "Africam, New Camera Alert: Meno a Kwena", url: "https://africam.com/new-camera-alert-meno-a-kwena/" },
      { label: "Explorersweb, best wildlife cams", url: "https://explorersweb.com/best-wildlife-cams-october/" },
      { label: "Audley Travel, zebra migration", url: "https://www.audleytravel.com/us/botswana/country-guides/zebra-migration" },
    ],
  },
  {
    id: "rosies-pan-kruger",
    name: "Rosie's Pan Waterhole",
    place: "Balule Nature Reserve, Greater Kruger, Limpopo",
    country: "South Africa",
    lat: -24.17,
    lng: 31.05,
    tz: "Africa/Johannesburg",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["Cq2qCph6Lx8"] },
    night: true,
    expect: { title: ["Rosie"] },
    credit: { name: "Africam", url: "https://africam.com/wildlife/stream/rosies-pan" },
    headline: "Elephants drink and mirror themselves in a quiet bush waterhole.",
    looking:
      "A camera in a hide at a secluded waterhole near Naledi Game Lodge in Balule Nature Reserve, part of the Greater Kruger. Because it is remote, the camera is fully solar powered.",
    watchFor: [
      "Elephant herds drinking, often in the heat of the day",
      "Dusk and night visits by lion, hyena and other animals under infrared",
      "Dry season (roughly May to October), when the pan draws the most animals",
    ],
    history:
      "Balule is one of the private reserves that share unfenced borders with Kruger National Park. Africam runs several live cameras in the area, and Rosie's Pan is hosted by Naledi Game Lodge. The camera runs on solar power because of its remote location.",
    facts: [
      "The camera is completely solar powered.",
      "Naledi Game Lodge is in a private reserve within the Greater Kruger National Park.",
    ],
    sources: [
      { label: "Africam, Rosie's Pan", url: "https://africam.com/wildlife/stream/rosies-pan" },
      { label: "Africam, Naledi Bush Lodge", url: "https://africam.com/lodge/naledi-bush-lodge" },
      { label: "Africa Freak, Naledi Rosie's Pan", url: "https://africafreak.com/naledi-rosies-pan" },
    ],
  },
  {
    id: "mara-bushtops-salt-lick",
    name: "Mara Bushtops Salt Lick",
    place: "Mara Bushtops camp, eastern edge of the Maasai Mara ecosystem",
    country: "Kenya",
    lat: -1.45,
    lng: 35.35,
    tz: "Africa/Nairobi",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["xXZqU5vnEug"] },
    night: true,
    expect: { title: ["Mara Bushtops", "Maasai Mara"] },
    credit: { name: "Bushtops Safaris (Mara Bushtops camp)", url: "https://www.youtube.com/watch?v=xXZqU5vnEug" },
    headline: "A natural salt lick in front of a safari camp, visited by giraffe, zebra and elephant.",
    looking:
      "The camera looks out over the natural salt lick in front of Mara Bushtops camp, where animals come to take minerals. Infrared lets it keep showing visitors after dark.",
    watchFor: [
      "Giraffes and zebra drifting in during daylight, busiest roughly 10am to 4pm Kenya time",
      "Elephants and buffalo at the lick, sometimes after dark under infrared",
      "Predators such as lions or leopards showing up at dusk or night",
    ],
    history:
      "Mara Bushtops is a 12-tent camp that sits in front of what press coverage calls the largest natural salt lick in the Masai Mara. The camp launched this webcam in late 2023 so people could watch the lick from anywhere. It is described as hosted on the Bushtops YouTube channel and archives the previous 12 hours of footage.",
    facts: [
      "The camp has 12 tents and sits on the eastern edge of the Masai Mara ecosystem.",
      "Guests reach it by light aircraft to Siana Springs airstrip or by road via Narok and Sekenani.",
    ],
    sources: [
      { label: "Mara Bushtops launches new webcam (ATTA)", url: "https://atta.travel/resource/mara-bushtops-launches-new-webcam-to-the-wild.html" },
      { label: "View Kenya's wildlife 24/7 (Tourism Update)", url: "https://www.tourismupdate.com/article/view-kenyas-wildlife-247" },
      { label: "Mara Bushtops Camp (safari.com)", url: "https://www.safari.com/mara-bushtops" },
    ],
  },
  {
    id: "nkorho-waterhole",
    name: "Nkorho Bush Lodge Waterhole",
    place: "Nkorho Bush Lodge, northern Sabi Sand Private Game Reserve",
    country: "South Africa",
    lat: -24.72,
    lng: 31.45,
    tz: "Africa/Johannesburg",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["dIChLG4_WNs"] },
    night: true,
    expect: { title: ["Nkorho"] },
    credit: { name: "Africam (with Nkorho Bush Lodge)", url: "https://africam.com/lodge/nkorho-bush-lodge" },
    headline: "A bushveld waterhole where buffalo herds and lion prides turn up.",
    looking:
      "The camera is positioned at a waterhole not far from Nkorho Bush Lodge in the northern Sabi Sand. It often catches large buffalo herds and lion prides, plus elephants, hyenas and the odd leopard.",
    watchFor: [
      "Lions at the water, often around dawn and dusk",
      "Buffalo herds arriving in the heat of the day",
      "Hyenas and leopards after dark",
    ],
    history:
      "Nkorho Bush Lodge sits in the Sabi Sand Private Game Reserve, which shares an unfenced border with Kruger National Park. Africam has streamed from the lodge's waterhole for years and it has become a community favourite. Recent Africam posts show hyenas, a leopard visit and elephants at the water.",
    facts: [
      "Sabi Sand shares an unfenced boundary with Kruger National Park.",
      "The lodge is a small thatched camp, with sources giving six to eight units.",
    ],
    sources: [
      { label: "Nkorho Bush Lodge, Africam", url: "https://africam.com/lodge/nkorho-bush-lodge" },
      { label: "Nkorho stream, Africam", url: "https://www.africam.com/wildlife/stream/nkorho" },
    ],
  },
  {
    id: "stony-point-penguins",
    name: "Stony Point Penguin Colony",
    place: "Stony Point Nature Reserve, Betty's Bay, Western Cape",
    country: "South Africa",
    lat: -34.3722,
    lng: 18.8967,
    tz: "Africa/Johannesburg",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["l8eYe_CP1F4"] },
    expect: { title: ["Stony Point", "Penguin"] },
    credit: { name: "explore.org with CapeNature", url: "https://www.capenature.co.za/reserves/stony-point-nature-reserve" },
    headline: "African penguins nesting among the rocks and surf of a mainland colony.",
    looking:
      "The camera watches penguins on the rocks near the water at Stony Point, among the nests. Cormorants and gulls share the shoreline.",
    watchFor: [
      "Penguins porpoising in and out through the surf",
      "Nesting and chick feeding",
      "Cormorants and rock hyraxes on nearby rocks",
    ],
    history:
      "Stony Point is a CapeNature reserve at Betty's Bay, on the site of the old Waaygat whaling station. It is described as the third largest breeding colony of African penguins in the world, and one of the few easy to reach on the mainland. Visitors walk a boardwalk above the birds.",
    facts: [
      "Four cormorant species nest on the nearby rocks.",
      "The reserve opens 08:00 to 16:30.",
    ],
    sources: [
      { label: "Stony Point Nature Reserve (CapeNature)", url: "https://www.capenature.co.za/reserves/stony-point-nature-reserve" },
      { label: "Stony Point penguin colony (Birdingplaces)", url: "https://www.birdingplaces.eu/birdingplaces/south-africa/stony-point-penguin-colony" },
    ],
  },
  {
    id: "isla-tova-penguins",
    name: "Isla Tova Magellanic Penguin Colony",
    place: "Isla Tova, Patagonia Azul Provincial Park, Chubut",
    country: "Argentina",
    lat: -44.3,
    lng: -65.4,
    tz: "America/Argentina/Buenos_Aires",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["mrJ4JF2MovU"] },
    expect: { title: ["Isla Tova", "Magellanic"] },
    credit: { name: "CONICET (Flavio Quintana's lab) with Rewilding Argentina and explore.org", url: "https://www.youtube.com/watch?v=mrJ4JF2MovU" },
    headline: "A dense Magellanic penguin colony on a remote Patagonian island.",
    looking:
      "The camera looks across nests and burrows of Magellanic penguins on Isla Tova. The system runs on solar panels, batteries and antennas.",
    watchFor: [
      "Pairs arriving to nest from October",
      "Chicks in the burrows later in the season",
      "Imperial cormorants and southern giant petrels nearby",
    ],
    history:
      "Cameras were installed by CONICET researcher Flavio Quintana on three uninhabited islands, Tova, Tovita and Gran Robredo. They let researchers study breeding without disturbing the birds. Rewilding Argentina collaborated and the Chubut government supported it.",
    facts: [
      "The colony shares the park with cormorants and giant petrels.",
      "Streams run 24 hours during the breeding season.",
    ],
    sources: [
      { label: "CONICET streams return (Noticias Ambientales)", url: "https://noticiasambientales.com/environment-en/conicet-streams-return-now-featuring-the-intimate-life-of-magellanic-penguins-on-chubut-islands/" },
      { label: "Streaming cameras to study marine fauna (Noticias Ambientales)", url: "https://noticiasambientales.com/science/research-in-chubut-streaming-cameras-to-study-marine-fauna-in-remote-areas/" },
    ],
  },
  {
    id: "isla-tovita-whales",
    name: "Isla Tovita Whales and Seascape",
    place: "Isla Tovita, Patagonia Azul Provincial Park, Chubut",
    country: "Argentina",
    lat: -44.3,
    lng: -65.4,
    tz: "America/Argentina/Buenos_Aires",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["BlpneEUfK-0"] },
    expect: { title: ["Tovita", "Whales"] },
    credit: { name: "CONICET with Rewilding Argentina and explore.org", url: "https://www.youtube.com/watch?v=BlpneEUfK-0" },
    headline: "Open Patagonian sea where humpbacks and other whales pass.",
    looking:
      "A seascape camera on Isla Tovita looking out over open water, where whales are sometimes seen. It is one of the cameras on the park's islands.",
    watchFor: [
      "Blows and breaches on calm days",
      "Seabirds crossing the frame",
      "Morning light on flat water",
    ],
    history:
      "Tovita is one of three islands, with Tova and Gran Robredo, fitted with CONICET cameras in Patagonia Azul Provincial Park. The park's whale research has photo-identified humpback and sei whales, and recorded a blue whale. Southern right whales breed in nearby Golfo Nuevo from May to December.",
    facts: [
      "Researchers recorded a blue whale in the park, a first there.",
      "Whales have come within five meters of shore at Bahia Camarones.",
    ],
    sources: [
      { label: "Streaming cameras to study marine fauna (Noticias Ambientales)", url: "https://noticiasambientales.com/science/research-in-chubut-streaming-cameras-to-study-marine-fauna-in-remote-areas/" },
      { label: "Secret corner of Blue Patagonia (Noticias Ambientales)", url: "https://noticiasambientales.com/tourism/the-secret-corner-of-blue-patagonia-to-watch-whales-a-silent-refuge-on-the-chubut-coast/" },
    ],
  },
  {
    id: "big-sur-condor-sanctuary",
    name: "Big Sur Condor Sanctuary",
    place: "Ventana Wildlife Society Condor Sanctuary, Big Sur, California",
    country: "United States",
    lat: 36.24,
    lng: -121.69,
    tz: "America/Los_Angeles",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["2sFs4U7F2-E"] },
    expect: { title: ["Condor", "Big Sur"] },
    credit: { name: "Ventana Wildlife Society with explore.org", url: "https://www.ventanaws.org/condor_cam.html" },
    headline: "Wild California condors landing at a release pen above the Big Sur coast.",
    looking:
      "The camera watches the release pen and surrounding perches at the sanctuary. Wild condors that visit regularly can be seen feeding and resting.",
    watchFor: [
      "Condors soaring in on afternoon thermals",
      "Birds gathering at the pen and perches",
      "Quiet mornings with birds sunning",
    ],
    history:
      "Ventana Wildlife Society has released condors at Big Sur since 1997. Its webcam, from 2013 with the Oakland Zoo, was billed as the first to stream wild condors live. A 2020 wildfire destroyed the research building, pens and other facilities.",
    facts: [
      "The central California population is over 100 condors, and about half visit Big Sur.",
      "The sanctuary covers about 80 acres.",
    ],
    sources: [
      { label: "Condor Webcam (Ventana Wildlife Society)", url: "https://www.ventanaws.org/condor_cam.html" },
      { label: "Ventana Wildlife Society (Wikipedia)", url: "https://en.wikipedia.org/wiki/Ventana_Wildlife_Society" },
      { label: "Wildfire strikes condor sanctuary (The Wildlife Society)", url: "https://wildlife.org/watch-wildfire-strikes-california-condor-sanctuary/" },
    ],
  },
  {
    id: "scarlet-macaw-high-feeder",
    name: "Scarlet Macaw High Canopy Feeder",
    place: "Punta Islita, Nicoya Peninsula, Guanacaste",
    country: "Costa Rica",
    lat: 9.857,
    lng: -85.38,
    tz: "America/Costa_Rica",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["8DRsVKLC2co"] },
    expect: { title: ["Scarlet Macaws", "Canopy Feeder"] },
    credit: { name: "Macaw Recovery Network with explore.org", url: "https://macawrecoverynetwork.org/" },
    headline: "Wild scarlet macaws drop in at a feeder high in the canopy of a Costa Rican forest.",
    looking:
      "A raised feeder platform among the tree branches where released and wild-born scarlet macaws come to eat. The camera is set close, so the birds fill the frame and you can see their feather detail.",
    watchFor: [
      "Pairs of macaws squabbling over the best perch",
      "Early morning and late afternoon, when the birds are most active",
      "Dry season (roughly December to April) for the clearest light",
    ],
    history:
      "The Macaw Recovery Network has reintroduced scarlet macaws around Punta Islita on the Nicoya Peninsula since 2011, and the released population is now breeding in the wild. Supplemental feeding is a soft-release method that helps newly released birds find food while they learn the forest. The feeder is permitted for this purpose, as feeding wild macaws is otherwise illegal in Costa Rica.",
    facts: [
      "Scarlet macaws have been reintroduced at Punta Islita since 2011 and now breed in the wild.",
      "The Macaw Recovery Network also runs a breeding center holding over 100 macaws, many destined for release.",
    ],
    sources: [
      { label: "Macaw Recovery Network and Punta Islita (search result)", url: "https://wildnet.org/?p=3565" },
      { label: "Macaw Recovery Network", url: "https://macawrecoverynetwork.org/?p=7470" },
      { label: "explore.org macaw cams announcement", url: "https://explore.org/events/watch/ytb_utvrdZ6BlM" },
    ],
  },
  {
    id: "utopia-village-reef-wall",
    name: "Utopia Village Reef Wall",
    place: "Utopia Village, Utila, Bay Islands",
    country: "Honduras",
    lat: 16.09,
    lng: -86.95,
    tz: "America/Tegucigalpa",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["Sq-X4Ga1oyc"] },
    expect: { title: ["Utopia Village", "Reef Cam"] },
    credit: { name: "explore.org with Utopia Village Dive Resort", url: "https://www.youtube.com/watch?v=Sq-X4Ga1oyc" },
    headline: "An underwater camera on a Caribbean reef wall off Utila, with rays and fish passing through.",
    looking:
      "A fixed camera at the edge of the reef wall off Utopia Village, a dive resort on Utila's southwest side. It looks out over open blue water where fish, turtles and the occasional ray cruise past.",
    watchFor: [
      "Spotted eagle rays gliding along the wall",
      "Schools of fish in midday light",
      "Whale sharks are seen around Utila roughly January to May, though not reliably on camera",
    ],
    history:
      "Utila is the smallest of Honduras's three main Bay Islands, about 30 miles off the northern coast. It is well known for diving, and Utopia Village is a beach resort built beside an abundant reef. The explore.org camera is part of a set of year-round cameras on the island, hosted with the resort and explore.org's resident naturalist Mike Fitz.",
    facts: [
      "Utila lies roughly 30 miles (48 km) north of the Honduran mainland.",
      "Dive operators list eagle rays and whale sharks among Utila's regular sightings.",
    ],
    sources: [
      { label: "Utopia Village Underwater Play by Play (explore.org)", url: "https://explore.org/events/watch/ytb_cJo6VnjdoJ" },
      { label: "Utopia Village Live Chat (explore.org)", url: "https://explore.org/events/watch/ytb_K6SPHJUQXM" },
      { label: "Utopia Village on PADI", url: "https://padi.com/dive-center/honduras/utopia-village-u-dive" },
    ],
  },
  {
    id: "coral-city-camera",
    name: "Coral City Camera, PortMiami",
    place: "East end of PortMiami, Biscayne Bay, Miami",
    country: "United States",
    lat: 25.774,
    lng: -80.133,
    tz: "America/New_York",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["7i8ARjIeM2k"] },
    expect: { title: ["Coral City"] },
    credit: { name: "Coral Morphologic", url: "https://www.youtube.com/watch?v=7i8ARjIeM2k" },
    headline: "A 360-degree camera on a wild urban reef beside Miami's cruise port.",
    looking:
      "An underwater camera about ten feet down on a reef at the easternmost point of PortMiami. It watches corals, sponges and a steady parade of local fish in the shipping channel's shadow.",
    watchFor: [
      "Sharks and large fish passing through, often at dusk",
      "Clearer water on incoming tides",
      "The coral colonies themselves, which change slowly over weeks",
    ],
    history:
      "Coral City Camera was deployed in 2019 by Coral Morphologic, a duo of marine biologist Colin Foord and musician Jared McKay, as an art and science project. It was supported by grants including Knight Foundation and National Endowment for the Arts funding, and recordings have been offered to researchers. Foord has reported more than 185 fish species seen on it.",
    facts: [
      "The camera sits roughly ten feet deep at PortMiami's east end.",
      "Foord reported 157 fish species in 2021 and over 185 by 2022.",
    ],
    sources: [
      { label: "Coral's City (Burnaway)", url: "https://burnaway.org/magazine/corals-city" },
      { label: "Local10 on the Coral City webcam", url: "https://local10.com/news/local/2022/08/24/popular-coral-city-webcam-exciting-scientists-over-health-of-reefs-that-are-dying-globally" },
      { label: "Reef Builders", url: "https://reefbuilders.com/2023/10/09/coral-city-camera-is-an-underwater-live-stream-you-can-watch-all-day" },
    ],
  },
  {
    id: "monterey-jelly-cam",
    name: "Monterey Bay Aquarium Jelly Cam",
    place: "Monterey Bay Aquarium, Monterey, California",
    country: "United States",
    lat: 36.6183,
    lng: -121.9018,
    tz: "America/Los_Angeles",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["eQ_foBERmzA"] },
    hours: [7, 19],
    expect: { title: ["Jelly Cam"] },
    credit: { name: "Monterey Bay Aquarium", url: "https://www.youtube.com/watch?v=eQ_foBERmzA" },
    headline: "Pacific sea nettles pulse through blue water in a tall tank at Monterey Bay Aquarium.",
    looking:
      "A view of the Pacific sea nettle tank, with orange and gold bells drifting against deep blue. A camera hidden in the roof points down toward the front of the tall tank.",
    watchFor: [
      "Long frilled tentacles trailing behind each bell",
      "Feeding time, when the jellies gather and move their mouth-arms",
      "Quiet daytime hours with fewer visitors affecting the water",
    ],
    history:
      "Monterey Bay Aquarium first displayed moon jellies in 1985 and opened a permanent jellies gallery in 1996 as part of the Open Sea wing. The sea nettle webcam launched around the aquarium's 30th anniversary and became its seventh webcam. The animals are bred in the aquarium since warm water has at times kept wild sea nettles away.",
    facts: [
      "The sea nettle is Chrysaora fuscescens, found along the eastern Pacific.",
      "The stream includes ambient audio made for the exhibit.",
    ],
    sources: [
      { label: "Live Science on the Jelly Cam", url: "https://livescience.com/48753-jellyfish-cam-monterey-bay.html" },
      { label: "Monterey County Now on the launch", url: "https://www.montereycountynow.com/blogs/animal_blog/monterey-bay-aquarium-launches-jellyfish-webcam-or-as-one-local-calls-it-the-best-thing/article_74766000-69d8-11e4-be4c-03b681d44b44.html" },
    ],
  },
  {
    id: "monterey-open-sea-cam",
    name: "Monterey Bay Aquarium Open Sea Cam",
    place: "Monterey Bay Aquarium, Monterey, California",
    country: "United States",
    lat: 36.6183,
    lng: -121.9018,
    tz: "America/Los_Angeles",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["n_GpVsz4nHU"] },
    hours: [7, 19],
    expect: { title: ["Open Sea"] },
    credit: { name: "Monterey Bay Aquarium", url: "https://www.youtube.com/watch?v=n_GpVsz4nHU" },
    headline: "Tuna, sardines and turtles circle the aquarium's million-gallon open ocean tank.",
    looking:
      "A view into the Open Sea exhibit, a deep tank behind one of the world's largest single-paned windows. Schools of fish sweep across the blue while larger animals pass close to the glass.",
    watchFor: [
      "Bluefin and yellowfin tuna powering past",
      "Schools of sardines turning together",
      "Green sea turtles and pelagic rays at the window",
    ],
    history:
      "The Open Sea galleries reopened in 2011 to highlight migrations across the Pacific. The tank holds about 1.2 million US gallons. An earlier renovation followed damage to structural glass tiles caused by turbulent swimming of large tuna.",
    facts: [
      "The exhibit holds roughly 1,200,000 US gallons.",
      "The aquarium is one of very few to show both bluefin and yellowfin tuna.",
    ],
    sources: [
      { label: "Monterey Bay Aquarium (Wikipedia)", url: "https://en.wikipedia.org/wiki/Monterey_Bay_Aquarium" },
      { label: "Wetpixel on the new exhibits", url: "https://wetpixel.com/articles/monterey-bay-aquarium-launches-new-exhibitions" },
    ],
  },
  {
    id: "calacademy-coral-reef",
    name: "Philippine Coral Reef Tank",
    place: "California Academy of Sciences, Golden Gate Park, San Francisco",
    country: "United States",
    lat: 37.7699,
    lng: -122.4661,
    tz: "America/Los_Angeles",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["je7nCiZhEJE"] },
    expect: { title: ["Coral Reef"] },
    credit: { name: "California Academy of Sciences", url: "https://calendar.calacademy.org/exhibits/philippine-coral-reef" },
    headline: "A diver works through one of the deepest living coral reef displays in the world.",
    looking:
      "The Academy's Philippine Coral Reef tank, packed with colorful corals and reef fish. Divers sometimes appear while tending the exhibit.",
    watchFor: [
      "Divers feeding and maintaining the tank",
      "Sharks and rays moving above the corals",
      "Bright midday colors when the lights are fully up",
    ],
    history:
      "The tank opened with the Academy's new building in Golden Gate Park in 2008. It holds about 212,000 gallons and stands roughly 25 feet tall. The Academy's exhibit page offers a livestreaming webcam of the reef.",
    facts: [
      "The tank holds about 212,000 gallons.",
      "Visitors see it from above and through windows downstairs.",
    ],
    sources: [
      { label: "Philippine Coral Reef exhibit page", url: "https://calendar.calacademy.org/exhibits/philippine-coral-reef" },
      { label: "Academy press release", url: "https://calendar.calacademy.org/press/releases/world’s-deepest-living-coral-reef-display-to-debut-in-san-francisco" },
    ],
  },
  {
    id: "wolf-center-north",
    name: "International Wolf Center North Camera",
    place: "International Wolf Center, Ely, Minnesota",
    country: "United States",
    lat: 47.903,
    lng: -91.867,
    tz: "America/Chicago",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["5e4lsEe4Vew"] },
    expect: { title: ["Wolf Center", "North"] },
    credit: { name: "International Wolf Center with explore.org", url: "https://wolf.org/" },
    headline: "Ambassador wolves roam a snowy enclosure in northern Minnesota.",
    looking:
      "One of two cameras on the International Wolf Center's wolf pack enclosure near Ely. It watches the ambassador wolves as they rest, play and patrol.",
    watchFor: [
      "Peak activity around 6 to 9 am and 5 to 8 pm Central",
      "Winter, when snow makes the wolves easy to spot",
      "Howling and pack greetings",
    ],
    history:
      "The Center added two live cameras on explore.org in May 2020 through a partnership. The pack then included Axel, Grayson, Denali and Bolz. As of 2025 its exhibit pack was listed as Rieka, Blackstone, Caz, Cedar and Rowan.",
    facts: [
      "The Center's pack members are ambassador wolves in an enclosure.",
      "Cameras may be switched off for health checks and maintenance.",
    ],
    sources: [
      { label: "International Wolf Center partnership with explore.org", url: "https://northernwilds.com/international-wolf-center-announces-new-partnership-with-explore-org/" },
      { label: "Wolf Center webcams", url: "https://wolf.org/wolves/webcams/webcam.asp" },
    ],
  },
  {
    id: "lucerne-chapel-bridge",
    name: "Lucerne Chapel Bridge and Old Town",
    place: "Lucerne (Luzern), on the River Reuss",
    country: "Switzerland",
    lat: 47.0517,
    lng: 8.3075,
    tz: "Europe/Zurich",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["QIt1FaDMnQc"] },
    expect: { title: ["Luzern", "Lucerne"] },
    credit: { name: "Tele1 (Zentralschweizer Fernsehen)", url: "https://www.youtube.com/watch?v=QIt1FaDMnQc" },
    headline: "The covered wooden bridge and stone water tower in the middle of Lucerne.",
    looking:
      "A city view of the Chapel Bridge (Kapellbrücke) and the old town along the Reuss. The exact camera position was not confirmed.",
    watchFor: [
      "Swans and boats on the Reuss near the bridge",
      "Soft evening light on the old town roofs",
      "Clear mornings when the mountains show behind the town",
    ],
    history:
      "The Chapel Bridge is a wooden footbridge with a roof, built in the 14th century (sources give dates from 1333 to 1365). The octagonal stone Water Tower beside it is older than the bridge and has served as a lookout, archive, treasury and prison. A fire on the night of 18 August 1993 destroyed most of the bridge and many of its painted roof panels. It was rebuilt and reopened in April 1994.",
    facts: [
      "The 1993 fire destroyed about two thirds of the bridge; the city council decided to rebuild it the same day.",
      "Many of the triangular paintings under the roof today are facsimiles of the originals.",
      "The Water Tower survived the fire, though its stone was damaged by the heat.",
    ],
    sources: [
      { label: "Luzern Tourismus: Chapel Bridge webcam", url: "https://www.luzern.com/de/webcam/kapellbruecke" },
      { label: "Kapellbruecke.com: A landmark is on fire", url: "https://www.kapellbruecke.com/en/stories/a-landmark-is-on-fire/" },
      { label: "Luzern Tourismus: Chapel Bridge", url: "https://www.luzern.com/en/poi/chapel-bridge?type=1773135491" },
    ],
  },
  {
    id: "milan-skyline-porta-nuova",
    name: "Milan Skyline",
    place: "Milan, Lombardy",
    country: "Italy",
    lat: 45.4839,
    lng: 9.1904,
    tz: "Europe/Rome",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["dsoM6TYIkOI"] },
    expect: { title: ["Milan", "Skyline"] },
    credit: { name: "Espansione Tv", url: "https://www.youtube.com/watch?v=dsoM6TYIkOI" },
    headline: "Milan's glass towers rising over the city in clear light.",
    looking:
      "A skyline view of Milan's modern towers, most likely the Porta Nuova district around Piazza Gae Aulenti. The camera's exact spot and direction were not confirmed.",
    watchFor: [
      "Clear, cold winter days when the Alps can show on the horizon",
      "Towers lit up after sunset",
      "Morning haze burning off over the business district",
    ],
    history:
      "Porta Nuova is a large redevelopment on former railway land north of the city centre. Its UniCredit Tower, designed by Cesar Pelli, stands beside Porta Garibaldi station on Piazza Gae Aulenti. Wikipedia gives its spire height as 238 m, and it was long described as the tallest building in Italy.",
    facts: [
      "The UniCredit Tower is the headquarters of UniCredit and was designed by Cesar Pelli.",
      "Height figures differ by source (231 m or 238 m with spire).",
      "The district also holds the Bosco Verticale towers.",
    ],
    sources: [
      { label: "Wikipedia: UniCredit Tower", url: "https://en.wikipedia.org/wiki/UniCredit_Tower" },
      { label: "Wikipedia: Porta Nuova (Milan)", url: "https://en.wikipedia.org/wiki/Porta_Nuova_(Milan)" },
    ],
  },
  {
    id: "dawlish-sea-wall",
    name: "Dawlish Sea Wall and Railway",
    place: "Dawlish, Devon",
    country: "United Kingdom",
    lat: 50.5806,
    lng: -3.464,
    tz: "Europe/London",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["succ1fhHm7I"] },
    expect: { title: ["Dawlish"] },
    credit: { name: "Coast Cams (sponsored by Cofton Holidays)", url: "https://www.youtube.com/watch?v=succ1fhHm7I" },
    headline: "Red cliffs, a sea wall and trains passing within reach of the waves.",
    looking:
      "A fixed view of the Dawlish sea wall and the railway line along the coast, with the red Devon cliffs behind. Sunrise lights up the sea wall, and trains run right along it.",
    watchFor: [
      "Trains passing along the sea wall",
      "Storm waves breaking over the wall in winter",
      "Sunrise over the sea, since the coast faces east",
    ],
    history:
      "The South Devon Railway was built by Brunel and opened along this coast in the 1840s, with a sea wall to carry the line. It was planned with atmospheric propulsion, which was abandoned within about a year, and the line went over to steam. The wall has been battered by storms since the winter of 1872 to 1873, when it suffered major breaches.",
    facts: [
      "The atmospheric system failed partly because sea spray made the pipes hard to seal.",
      "A surviving pumping house still stands near Dawlish station.",
      "Cofton Holidays, the sponsor, is a holiday park near Dawlish Warren.",
    ],
    sources: [
      { label: "Wikipedia: Dawlish", url: "https://en.wikipedia.org/wiki/Dawlish" },
      { label: "Dawlish Trains: Sea Wall History", url: "https://www.dawlishtrains.com/history.html" },
      { label: "Cofton Holidays", url: "https://coftonholidays.co.uk/accommodation/campsites-devon/campsite-on-devon-coast/" },
    ],
  },
  {
    id: "lyme-regis-harbour",
    name: "Lyme Regis Harbour and The Cobb",
    place: "Lyme Regis, Dorset",
    country: "United Kingdom",
    lat: 50.7222,
    lng: -2.9338,
    tz: "Europe/London",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["rulGLEdCHZU"] },
    expect: { title: ["Lyme Regis"] },
    credit: { name: "Dorset Council", url: "https://www.youtube.com/watch?v=rulGLEdCHZU" },
    headline: "The curved stone arm of The Cobb wrapping a small Dorset harbour on the Jurassic Coast.",
    looking:
      "A high view over Lyme Regis harbour, taking in the boats inside the Cobb and the seafront beyond. The camera sits high up, looking across the harbour. The exact mounting point was not confirmed.",
    watchFor: [
      "Fishing boats and small craft moving in and out on the tide",
      "Soft light over Lyme Bay near sunset",
      "Waves breaking on the Cobb wall in a southwesterly blow",
    ],
    history:
      "The Cobb is Lyme Regis's harbour wall, and the earliest known mention of it is from 1294, though it probably predates the town's 1284 royal charter. Storms damaged it repeatedly over the centuries. Much of what stands today dates from the late 18th and 19th centuries, using Portland stone, with the High Wall built in 1819-1820. It is Grade I listed.",
    facts: [
      "The steps known as Granny's Teeth appear in Jane Austen's Persuasion",
      "The Cobb features in the 1981 film The French Lieutenant's Woman",
      "The Cobb is Grade I listed",
    ],
    sources: [
      { label: "Visit Dorset: The Cobb at Lyme Regis", url: "https://www.visit-dorset.com/lyme-regis/explore-discover/the-cobb/" },
      { label: "Visit Dorset: Lyme Regis webcams", url: "https://www.visit-dorset.com/lyme-regis/webcams/" },
      { label: "Dorset HER: The Cobb watching brief", url: "https://heritage.dorsetcouncil.gov.uk/Source/SDO21125" },
    ],
  },
  {
    id: "west-bay-harbour",
    name: "Bridport Harbour at West Bay",
    place: "West Bay, Bridport, Dorset",
    country: "United Kingdom",
    lat: 50.7107,
    lng: -2.7598,
    tz: "Europe/London",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["KoB32C-liwI"] },
    expect: { title: ["Bridport", "West Bay"] },
    credit: { name: "Dorset Council", url: "https://www.youtube.com/watch?v=KoB32C-liwI" },
    headline: "A Georgian harbour tucked below golden Jurassic Coast cliffs.",
    looking:
      "An elevated view over Bridport Harbour at West Bay, taking in the harbour, piers and the beach beside it. Dorset Council describes a 360-degree West Bay camera covering the promenade, piers, harbour, beach and clifftop. The exact mounting point was not confirmed.",
    watchFor: [
      "Fishing boats and pleasure craft working the harbour mouth",
      "Warm evening light on the East Cliff",
      "Surf pushing shingle against the beach in winter storms",
    ],
    history:
      "Bridport's harbour has moved twice, from about a mile inland to the coast, then roughly 270 metres west to its current site. It has been repeatedly silted, blocked by shingle and storm damaged. The present layout dates largely to work by Francis Giles in 1823-5, after earlier construction in 1740-4. It first served Bridport's rope and net trade, and the arrival of the railway in 1884 brought the resort.",
    facts: [
      "The West Wall was built in 2005 to shelter the harbour and reduce flood risk to the town",
      "The harbour's original trade was exporting Bridport rope and nets",
      "Railway arrival in 1884 helped turn West Bay into a resort",
    ],
    sources: [
      { label: "Wikipedia: West Bay, Dorset", url: "https://en.wikipedia.org/wiki/West_Bay,_Dorset" },
      { label: "Dorset HER: Bridport Harbour", url: "https://heritage.dorsetcouncil.gov.uk/Monument/MWX1552" },
      { label: "West Dorset Leisure Holidays: West Bay", url: "https://wdlh.co.uk/dorset-webcams/west-bay/" },
    ],
  },
  {
    id: "eype-beach-highlands-end",
    name: "Eype Beach from Highlands End",
    place: "Eype, near Bridport, Dorset",
    country: "United Kingdom",
    lat: 50.721,
    lng: -2.779,
    tz: "Europe/London",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["6jYtsS43mRM"] },
    expect: { title: ["Eype", "Highlands End"] },
    credit: { name: "West Dorset Leisure Holidays (Highlands End Holiday Park)", url: "https://wdlh.co.uk/dorset-webcams/highlands-end-eype/" },
    headline: "A clifftop holiday park view over Eype Beach and the Dorset headlands.",
    looking:
      "A clifftop camera at Highlands End Holiday Park looking over Eype House Holiday Park, Eype Beach and Thorncombe Beacon. The park describes it as facing west toward Lyme Regis, which makes it a good evening camera.",
    watchFor: [
      "Sunsets over Lyme Bay, as the park suggests",
      "Walkers on the South West Coast Path",
      "Occasional paragliders and paddleboarders",
    ],
    history:
      "Highlands End Holiday Park sits on the Jurassic Coast near Eype and West Bay, on a clifftop overlooking Lyme Bay. The park runs two webcams, this one facing west and a second facing east toward West Bay and Bridport. The coast here is part of the Jurassic Coast and the South West Coast Path.",
    facts: [
      "The park runs a second camera facing east to West Bay and Bridport",
      "The view includes Thorncombe Beacon",
      "The park is on the Jurassic Coast",
    ],
    sources: [
      { label: "Eype Webcam (WDLH)", url: "https://wdlh.co.uk/dorset-webcams/highlands-end-eype/" },
      { label: "West Dorset Leisure Holidays: West Bay cam", url: "https://wdlh.co.uk/dorset-webcams/highlands-end-west-bay-2/" },
    ],
  },
  {
    id: "fort-william-loch-linnhe",
    name: "Fort William and Loch Linnhe",
    place: "Fort William, Highland",
    country: "United Kingdom",
    lat: 56.819,
    lng: -5.113,
    tz: "Europe/London",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["2occtpoOu_w"] },
    expect: { title: ["Fort William"] },
    credit: { name: "Alex Scotventure", url: "https://www.youtube.com/watch?v=2occtpoOu_w" },
    headline: "Sunrise colours over Loch Linnhe from the edge of Fort William.",
    looking:
      "A camera at or near the West End Car Park looking across Loch Linnhe to the hills beyond. Sunrise throws warm light over the loch and hills. The exact mounting point was not confirmed.",
    watchFor: [
      "Sunrise and sunset colour on the loch",
      "Boats near the pontoons beside the car park",
      "Weather rolling down the Great Glen",
    ],
    history:
      "Fort William lies near the head of Loch Linnhe at the southern end of the Great Glen, where the rivers Nevis and Lochy meet. It takes its name from a fort built by Cromwellian forces in 1654 and rebuilt in 1690 and named for William III. The fort was dismantled in the 19th century to make way for the railway. The town is a major base for hillwalking and climbing on Ben Nevis.",
    facts: [
      "Fort William was the first town in Britain to light its streets entirely by hydroelectricity",
      "The town sits at the southern end of the Great Glen",
      "Ben Nevis, the highest mountain in the British Isles, is close by",
    ],
    sources: [
      { label: "Wikipedia: Fort William, Scotland", url: "https://en.wikipedia.org/wiki/Fort_William,_Scotland" },
      { label: "About Fort William: webcams", url: "https://aboutfortwilliam.com/webcams" },
    ],
  },
  {
    id: "zaanse-schans-windmills",
    name: "Zaanse Schans Windmills",
    place: "Zaanse Schans, Zaandam, North Holland",
    country: "Netherlands",
    lat: 52.4757,
    lng: 4.8171,
    tz: "Europe/Amsterdam",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["o9MIV7sep5k"] },
    expect: { title: ["Zaanse Schans"] },
    credit: { name: "WebCam NL", url: "https://www.youtube.com/watch?v=o9MIV7sep5k" },
    headline: "Working windmills and green wooden houses on the River Zaan.",
    looking:
      "A pan-tilt-zoom camera, per the stream title, looking over the windmills and wooden houses of Zaanse Schans. The operator may move the view between mills, so the framing can change.",
    watchFor: [
      "Mill sails turning on windy days",
      "Soft golden light on the wooden houses at dusk",
      "Boats and reflections on the Zaan in calm weather",
    ],
    history:
      "Zaanse Schans began as a fortification (a schans, or sconce) during the Eighty Years' War against Spain. From 1961 to 1974, old buildings from across the Zaanstreek were moved to the site, and two of the windmills stand on their original spots. The region once had around 600 active windmills in the 17th and 18th centuries.",
    facts: [
      "Ten large windmills stand at Zaanse Schans, mostly from the 17th and 18th centuries",
      "Today they grind oil, spices and colourings",
      "Most buildings were relocated here between 1961 and 1974",
    ],
    sources: [
      { label: "Wikipedia: Zaanse Schans", url: "https://en.wikipedia.org/wiki/Zaanse_Schans" },
      { label: "Zaanse Schans windmills panorama webcam listing", url: "https://openwebcamdb-vwlaqcar.on-forge.com/webcams/zaanse-schans-windmills-panorama" },
    ],
  },
  {
    id: "satta-pass-fuji",
    name: "Mt. Fuji from Satta Pass",
    place: "Satta Pass, Shizuoka City",
    country: "Japan",
    lat: 35.09,
    lng: 138.519,
    tz: "Asia/Tokyo",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["GsD9QQEKSzQ"] },
    expect: { title: ["Fuji", "Satta"] },
    credit: { name: "Shizuoka City Satta Pass Live Camera", url: "https://www.youtube.com/watch?v=GsD9QQEKSzQ" },
    headline: "Hiroshige's famous Fuji view, over blue Suruga Bay.",
    looking:
      "A fixed camera on Satta Pass looking across Suruga Bay toward Mt. Fuji. On a clear day Fuji rises over the blue bay. The pass also overlooks the Tomei Expressway, National Route 1 and JR lines below.",
    watchFor: [
      "Clear, cold mornings when Fuji is sharpest",
      "Snow on the cone in winter and spring",
      "Haze in summer that can hide the mountain",
    ],
    history:
      "Satta Pass sits on the old Tokaido road between Okitsu and Yui. It is the spot tied to Hiroshige's Fifty-three Stations of the Tokaido print of Yui. The pass was treacherous, and a safer coastal route became possible after the 1854 earthquake raised the coastline.",
    facts: [
      "The view takes in Fuji, Suruga Bay and the Tomei Expressway",
      "The British Museum holds Hiroshige prints of the Satta view",
      "Fuji is a World Heritage Site",
    ],
    sources: [
      { label: "Visit Shizuoka: Satta Pass", url: "https://www.visit-shizuoka.com/en/spot/detail_233.html" },
      { label: "British Museum: Hiroshige print", url: "https://www.britishmuseum.org/collection/object/A_1906-1220-0-786" },
      { label: "Japan Travel: Satta Pass", url: "https://en.japantravel.com/shizuoka/splendid-views-from-satta-toge-pass/26420" },
    ],
  },
  {
    id: "jukkoku-pass-suruga-bay",
    name: "Jukkoku Pass and Suruga Bay",
    place: "Jukkoku Pass (Jukkoku-toge), between Hakone and Atami, Shizuoka/Kanagawa border area",
    country: "Japan",
    lat: 35.095,
    lng: 139.02,
    tz: "Asia/Tokyo",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["jBPc3TGZin8"] },
    expect: { title: ["十国峠", "Jukkoku"] },
    credit: { name: "Fujiyama NAVI (フジヤマNAVI)", url: "https://www.youtube.com/watch?v=jBPc3TGZin8" },
    headline: "A mountain pass above Atami where the first light spreads across Suruga Bay.",
    looking:
      "The camera looks out from the high ridge at Jukkoku Pass over the sea of Suruga Bay. It is best at dawn, when the sun rises along the horizon and the bay turns orange.",
    watchFor: [
      "Sunrise colour over the bay, usually the best half hour of the day",
      "Clear, dry winter mornings, when distant coast and sometimes Mount Fuji show up",
      "Low cloud or sea mist rolling up the slopes in humid weather",
    ],
    history:
      "The name is usually read as 'ten provinces', from the belief that ten old provinces could be seen from the pass on a clear day. Travel sources list Izu, Suruga, Totomi, Kai, Shinano, Musashi, Sagami, Awa, Kazusa and Shimosa, though that list reads more like folklore than a survey. A funicular has served the summit since 1956. The pass sits inside Fuji-Hakone-Izu National Park, which was established in 1936.",
    facts: [
      "The funicular climbs about 101 m over roughly 300 m of track in about three minutes",
      "On clear days the summit view takes in Mount Fuji, the Southern Alps, Suruga Bay and the Miura Peninsula",
      "The pass is in Fuji-Hakone-Izu National Park, established in 1936",
    ],
    sources: [
      { label: "Prince Hotels, Jukkoku Pass", url: "https://www.princehotels.com/the-prince-hakone/hotels/jukkokutoge/" },
      { label: "Voyapon, stunning views of Mount Fuji from Jukkoku Pass", url: "https://voyapon.com/stunning-views-mount-fuji-jukkoku-pass/" },
    ],
  },
  {
    id: "kamikochi-kappa-bashi",
    name: "Kappa-bashi Bridge, Kamikochi",
    place: "Kappa-bashi, Kamikochi valley, Matsumoto, Nagano Prefecture",
    country: "Japan",
    lat: 36.2489,
    lng: 137.637,
    tz: "Asia/Tokyo",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["Iv2VUE_UhRQ"] },
    expect: { title: ["上高地", "KAMIKOCHI"] },
    credit: { name: "Gosenjaku Hotel Kamikochi", url: "https://www.gosenjaku.co.jp/english/" },
    headline: "The suspension bridge at the heart of Kamikochi, with the Hotaka peaks above the Azusa River.",
    looking:
      "The camera is run by the hotel that stands right beside Kappa-bashi. It looks across the Azusa River and the bridge toward the Hotaka mountain range, the classic Kamikochi view.",
    watchFor: [
      "Autumn colour on the slopes, usually peaking in October",
      "Morning mist on the river on cool, still days",
      "Fresh snow on the high peaks in late autumn, before the valley closes for winter",
    ],
    history:
      "Kappa-bashi is the best-known landmark of Kamikochi and the usual starting point for walks in the valley. The Gosenjaku Hotel beside it is described in a Japanese listing as founded in 1918. Its river-facing rooms are described as having the best views in Kamikochi. The valley is a mountain resort with a short season, and its hotels and transport close for winter.",
    facts: [
      "Gosenjaku Hotel is described as founded in 1918",
      "From the bridge area you can see the Hotaka mountain range",
      "Kamikochi's public transport and hotels reopen each spring after a winter closure",
    ],
    sources: [
      { label: "Gosenjaku Hotel (English site)", url: "https://www.gosenjaku.co.jp/english/?p=13577" },
      { label: "Accommodations in Kamikochi", url: "https://www.kamikochi.org/?p=3916" },
    ],
  },
  {
    id: "alishan-ogasawara-sunrise",
    name: "Alishan Ogasawara Sunrise Platform",
    place: "Ogasawara Mountain viewing platform, Alishan National Forest Recreation Area, Chiayi County",
    country: "Taiwan",
    lat: 23.511,
    lng: 120.804,
    tz: "Asia/Taipei",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["6Y97q9KrhwA"] },
    expect: { title: ["小笠原", "阿里山"] },
    credit: { name: "National Forest Recreation Areas live images (國家森林遊樂區即時影像)", url: "https://www.youtube.com/watch?v=6Y97q9KrhwA" },
    headline: "A sunrise lookout high in Alishan, with autumn maples above a sea of clouds.",
    looking:
      "The camera watches from the Ogasawara Mountain platform in Alishan. It looks out over the ridges and the cloud layer that fills the valleys at dawn.",
    watchFor: [
      "Sunrise just before and after dawn, when the cloud sea turns gold",
      "Red maple foliage in autumn",
      "Cold, clear mornings, which give the best chance of a visible cloud sea",
    ],
    history:
      "Ogasawara Mountain is one of the best-known sunrise spots in Alishan, along with Zhushan, which faces Yushan. Travel sources put the platform at about 2,488 m. It is reached by a steep climb of around 500 m from the forest railway station. The platform is also known as a good place to see autumn colour.",
    facts: [
      "The platform is at about 2,488 m, per travel sources",
      "Ogasawara and Zhushan are the two best-known sunrise spots in Alishan",
      "Zhushan's sunrise rises over Yushan, Taiwan's highest mountain",
    ],
    sources: [
      { label: "Chasing Sunrises in Alishan, Agoda", url: "https://www.agoda.com/travel-guides/taiwan/chasing-sunrises-in-alishan-national-scenic-area-top-spots-festivals-2" },
      { label: "Five wonders of Alishan, Traveller", url: "https://www.traveller.com.au/taiwan-ticking-off-the-five-wonders-of-alishan-h1f8h5" },
    ],
  },
  {
    id: "alishan-forest-railway",
    name: "Alishan Forest Railway",
    place: "Alishan Forest Railway, Alishan National Forest Recreation Area, Chiayi County",
    country: "Taiwan",
    lat: 23.5083,
    lng: 120.8049,
    tz: "Asia/Taipei",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["8cq-t5yKjvs"] },
    expect: { title: ["林業鐵路", "阿里山"] },
    credit: { name: "National Forest Recreation Areas live images (國家森林遊樂區即時影像)", url: "https://www.youtube.com/watch?v=8cq-t5yKjvs" },
    headline: "A small red mountain train rolling through cherry trees on a narrow-gauge forest line.",
    looking:
      "The camera watches a stretch of the Alishan Forest Railway where trains pass between trees. In spring the cherry blossom frames the red train. The exact stretch of track was not confirmed.",
    watchFor: [
      "Trains passing, when one is scheduled",
      "Cherry blossom in spring (March to April)",
      "Mist drifting through the trees in the morning",
    ],
    history:
      "The Alishan Forest Railway is an 86 km network of 762 mm (2 ft 6 in) narrow-gauge lines serving Alishan in Chiayi County. The Japanese colonial government built it to haul cypress and Taiwania timber, and sources give the opening as 1912. It is known for its Z-shaped switchbacks and more than 50 tunnels and 77 wooden bridges. It is listed as a potential World Heritage Site.",
    facts: [
      "86 km of 762 mm narrow-gauge track",
      "Over 50 tunnels and 77 wooden bridges",
      "Opened in 1912, built to carry timber",
    ],
    sources: [
      { label: "Alishan Forest Railway, Wikipedia", url: "https://en.wikipedia.org/wiki/Alishan_Forest_Railway" },
      { label: "Forestry agency, Alishan Forest Railway", url: "https://www.forest.gov.tw/en/0004703" },
    ],
  },
  {
    id: "techi-dam-lishan",
    name: "Techi Reservoir and Lishan",
    place: "Techi Reservoir, Lishan, Heping District, Taichung",
    country: "Taiwan",
    lat: 24.26,
    lng: 121.247,
    tz: "Asia/Taipei",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["ZayKvJKDPWc"] },
    expect: { title: ["德基水庫", "Techi"] },
    credit: { name: "Tourism Administration, Central Taiwan Mountain Scenic Area (交通部觀光署參山國家風景區管理處)", url: "https://www.youtube.com/watch?v=ZayKvJKDPWc" },
    headline: "A blue mountain reservoir behind Taiwan's tallest dam, high in the central ranges.",
    looking:
      "The camera looks over Techi Reservoir and the forested valley around Lishan, with the Jiayang alluvial fan in view. The reservoir sits on the Dajia River.",
    watchFor: [
      "Morning mist lifting off the water",
      "Changing water level through the dry and rainy seasons",
      "Autumn and winter light on the surrounding ridges",
    ],
    history:
      "Techi Dam is a concrete thin-arch dam on the Dajia River, completed in 1974 and run by Taiwan Power Company. Proposals to dam the river go back to the Japanese colonial era, and surveys started in 1936. The downstream dams came first, and their small storage meant uneven power output, which is why a high dam upstream was needed. It sits at the top of a cascade of six dams on the river.",
    facts: [
      "At 180 m, Techi is the highest dam in Taiwan",
      "Completed in 1974",
      "It and five other dams on the Dajia produce up to 1,100 MW",
    ],
    sources: [
      { label: "Techi Dam, Wikipedia", url: "https://en.wikipedia.org/wiki/Techi_Dam" },
      { label: "Dajia River, Wikipedia", url: "https://en.wikipedia.org/wiki/Dajia_River" },
    ],
  },
  {
    id: "annapurna-base-camp-machapuchare",
    name: "Machapuchare from Annapurna Base Camp",
    place: "Annapurna Base Camp, Annapurna Sanctuary, Kaski District",
    country: "Nepal",
    lat: 28.53,
    lng: 83.878,
    tz: "Asia/Kathmandu",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["NUN4Pgi0j9E"] },
    expect: { title: ["ANNAPURNA", "MACHAPUCHARE"] },
    credit: { name: "Webcam Nepal Annapurna", url: "https://www.youtube.com/watch?v=NUN4Pgi0j9E" },
    headline: "Fishtail peak and the Annapurna wall above a trekkers' lodge at 4,130 m.",
    looking:
      "The camera sits at Annapurna Base Camp and looks toward Machapuchare and the surrounding Annapurna peaks, with the lodge buildings at the edge of the frame.",
    watchFor: [
      "First light turning the peaks pink, early in the morning",
      "Clear, crisp spells after storms, especially in October and November",
      "Afternoon cloud usually builds and hides the summits",
    ],
    history:
      "Annapurna Base Camp sits in the Annapurna Sanctuary at about 4,130 m, though trekkers' sources vary between 4,130 and 4,140 m. It is a popular trekking destination. Machapuchare, at about 6,993 m, is regarded as sacred and is closed to climbers. The trek is run through lodges, which is how a camera can be powered and connected at that height.",
    facts: [
      "Annapurna Base Camp is at about 4,130 m",
      "Machapuchare is about 6,993 m high",
      "Machapuchare is declared sacred and closed to climbers",
    ],
    sources: [
      { label: "Machhapuchchhre, Wikipedia mirror", url: "https://c.enwp.org/wiki/Machhapuchchhre" },
      { label: "Himalayan Wonders, Machhapuchchhre", url: "https://www.himalayanwonders.com/content/peaks/machhapuchchhre.html" },
    ],
  },
  {
    id: "shirahama-ohama-beach",
    name: "Shirahama Ohama Beach",
    place: "Shirahama, Shimoda, Izu Peninsula, Shizuoka",
    country: "Japan",
    lat: 34.669,
    lng: 138.95,
    tz: "Asia/Tokyo",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["RP-wuud0NMU"] },
    expect: { title: ["Shirahama", "白浜"] },
    credit: { name: "mariner1173 (YouTube channel, surfcam)", url: "https://www.youtube.com/watch?v=RP-wuud0NMU" },
    headline: "A pale crescent of Izu sand, clear turquoise water and a green headland, watched by a surf cam.",
    looking:
      "A fixed surf camera looking across Shirahama Ohama, the long southern beach of the Shirahama coast near Shimoda. The frame shows a turquoise cove with a green headland at its edge. It is a surf-check view, so waves and the surf line are the main subject.",
    watchFor: [
      "Swell lines breaking along the beach, best checked in the morning",
      "Surfers and beachgoers in summer, a much emptier beach in winter",
      "Water colour shifting from turquoise to deep blue as the light and tide change",
    ],
    history:
      "Shirahama's coastline is split in two by Shirahama Shrine, and the southern part is Ohama Beach, about 700 meters long and described as the largest of Shimoda's beaches. The shrine is called the oldest in Izu, with a traditional age of over 2,400 years (a tradition, not a documented date). Its torii gate stands on a rock just off the beach. Shimoda is also a well known surfing area on the Izu Peninsula.",
    facts: [
      "Ohama Beach is about 700 meters long and is described as the largest of Shimoda's nine beaches.",
      "Shirahama Shrine, at the dividing point of the coast, is called the oldest shrine in Izu.",
      "On clear days the view from the beach includes distant Izu Oshima island.",
    ],
    sources: [
      { label: "Shirahama Ohama Beach (GLTJP directory)", url: "https://cdn.gltjp.com/en/directory/item/17580" },
      { label: "Shirahama Ohama Beach (Live the World)", url: "https://www.livetheworld.com/activities/japan/shirahama-ohama-beach" },
      { label: "Shirahama Shrine, Shimoda (Live the World)", url: "https://www.livetheworld.com/activities/japan/shirahama-shrine-shimoda" },
    ],
  },
  {
    id: "castlepoint-lighthouse",
    name: "Castlepoint Lighthouse",
    place: "Castlepoint, Wairarapa coast, North Island",
    country: "New Zealand",
    lat: -40.913,
    lng: 176.227,
    tz: "Pacific/Auckland",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["t0nYqriNf-w"] },
    night: true,
    expect: { title: ["Castlepoint", "Lighthouse"] },
    credit: { name: "Castlepoint Lighthouse (castlepointlighthouse.com)", url: "https://castlepointlighthouse.com/history" },
    headline: "A white lighthouse on a cliff of limestone reef, with the Pacific breaking below it.",
    looking:
      "A camera set on a higher outcrop looks down on the lighthouse at the northern end of Castlepoint reef. The tower sits on the cliff edge with open sea beyond. After dark the lighthouse beam is the main thing to watch.",
    watchFor: [
      "The light sweeping at dusk and through the night",
      "Big swells hitting the reef during southerly weather",
      "Clear mornings when the cliff and tower are brightly lit",
    ],
    history:
      "The lighthouse was first lit on 12 January 1913 and was the last of the staffed lights built in New Zealand. Its cast iron tower was made in Wellington, shipped to the beach, and hauled up to the reef by two horses, while the lens came from France and the lighting gear from Scotland. It was automated in 1988 and is now controlled from Wellington. In 1922 the principal keeper died after a fall from the tower.",
    facts: [
      "First lit 12 January 1913, one of the last staffed lighthouses built in New Zealand.",
      "Automated in 1988 and monitored remotely from Wellington.",
      "The tower was cast in Wellington and the lens was made in France.",
    ],
    sources: [
      { label: "Castle Point Lighthouse (Wikipedia)", url: "https://en.wikipedia.org/wiki/Castle_Point_Lighthouse" },
      { label: "Castle Point (Maritime New Zealand)", url: "https://www.maritimenz.govt.nz/public/lighthouses-of-new-zealand/castle-point/" },
      { label: "Castlepoint Lighthouse history", url: "https://castlepointlighthouse.com/history" },
    ],
  },
  {
    id: "lyall-bay-wellington",
    name: "Lyall Bay",
    place: "Lyall Bay, Wellington",
    country: "New Zealand",
    lat: -41.3295,
    lng: 174.7995,
    tz: "Pacific/Auckland",
    // Promoted from the vetting queue, Dec 21 2026: 14+ days at 95%+ uptime, live, HD and on target.
    source: { videoIds: ["AajdfhglWd8"] },
    expect: { title: ["Lyall Bay", "Wellington"] },
    credit: { name: "John Young (YouTube channel)", url: "https://www.youtube.com/watch?v=AajdfhglWd8" },
    headline: "Wellington's surf beach in one sweeping curve, with planes often passing overhead.",
    looking:
      "A view from a hillside over the curved sandy beach of Lyall Bay on Wellington's south coast. The bay opens toward Cook Strait, so you see swell, wind and weather arrive. Airport traffic is often visible on this side of the city.",
    watchFor: [
      "Southerly swells lining up on the beach, best with a northerly offshore wind",
      "Surfers and windsurfers on breezy days",
      "Aircraft taking off or landing nearby",
    ],
    history:
      "Lyall Bay Surf Life Saving Club formed in 1910 and is described as the first surf lifesaving club in Aotearoa. Surfing was popularised here when Duke Kahanamoku of Hawaii visited in March 1915 and demonstrated to a large crowd. The beach is now about two thirds of its original size, because construction of Wellington Airport took the eastern third. The breakwater built with the airport in the 1950s also shapes the surf.",
    facts: [
      "Duke Kahanamoku demonstrated surfing at Lyall Bay in March 1915.",
      "Lyall Bay Surf Life Saving Club, formed 1910, is described as the first in Aotearoa.",
      "Airport construction removed roughly a third of the beach.",
    ],
    sources: [
      { label: "Lyall Bay (Wikipedia)", url: "https://en.wikipedia.org/wiki/Lyall_Bay" },
      { label: "Lyall Bay Days (Museums Wellington)", url: "https://www.museumswellington.org.nz/lyall-bay-days/" },
      { label: "Lyall Bay break guide (Surf-Forecast)", url: "https://it.surf-forecast.com/breaks/Lyall-Bay" },
    ],
  },
];
