type Detail = [name: string, x: number, y: number, text: string];
type Study = {
  file: string;
  title: string;
  size: [number, number];
  details: Detail[];
  accession: string;
  object: string;
  connection: string;
};

export const studies: Record<string, Study> = {
  "living-room": {
    file: "beadle-marker", title: "Beadle, the Photographer", size: [1600,1600],
    details: [
      ["The tent", 53, 35, "Read the lettering on the canvas. Richard Beadle put his name and profession on the outside of his studio, a tent at West Capitol and Roach."],
      ["The move", 50, 74, "Find the date in the inscription. In 1906 Beadle moved his studio to 119½ North Farish Street. What might a permanent address have meant to a returning customer?"],
    ],
    accession: "SRM-2026-143", object: "Richard Beadle’s camera equipment",
    connection: "The museum catalog pairs a piece of camera equipment with a small leather pouch. Imagine packing up the studio at the end of a day in that tent.",
  },
  fashion: {
    file: "places-of-worship", title: "Made, Mended, Worn", size: [914,1600],
    details: [
      ["Pattern", 20, 26, "Follow the large shapes in the fabric from shoulder to hem. Where does the pattern change direction as the dress folds?"],
      ["Two hats", 37, 81, "Compare the broad brim in the seated portrait with the light hat below it. What can you see about the shape of a hat when nobody is wearing it?"],
    ],
    accession: "SRM-2026-147", object: "Light-colored felt hat",
    connection: "The catalog identifies the material as felt. The record does not establish who wore it. What evidence would you look for inside the brim?",
  },
  "kitchen-table": {
    file: "label-2", title: "Around the Kitchen Table", size: [914,1600],
    details: [
      ["Cafeteria", 81, 52, "The Jackson Women’s Club sponsored this cafeteria lunch in the 1950s. Look for the hands around the plate. Who made the meal possible beyond the frame?"],
      ["Committee", 81, 77, "The YWCA management committee gathers around another table. Compare the papers here with the dishes in the lunch photograph. What work is happening in each scene?"],
    ],
    accession: "SRM-2026-616", object: "Y.W.C.A. cooking class at Smith Robertson School",
    connection: "A separate photograph shows students and an adult at a table of baked goods. The archive gives no date for the class.",
  },
  midwives: {
    file: "label-3", title: "Who Could Practice?", size: [914,1600],
    details: [
      ["The meeting", 76, 27, "Look at the rows of white caps facing Eliza Farish Pillars. Meetings brought practicing midwives together as the state expanded its supervision."],
      ["The permit", 75, 53, "A state permit occupies the middle of the panel. Midwives had to renew permission to practice even when families already knew and trusted them."],
    ],
    accession: "SRM-2026-200", object: "T. J. Handy’s midwife permit",
    connection: "Compare the panel with a later permit issued in Hazlehurst, Copiah County, for 1973–74. The dates show how long the state’s permit system continued.",
  },
  commerce: {
    file: "label-4", title: "Where We Gathered", size: [914,1600],
    details: [
      ["The storefront", 75, 59, "The panel identifies a Farish Street store and juke joint around the 1930s. Look for the signs above the entrance. How could a passerby tell what happened inside?"],
      ["The cab", 73, 82, "Find the lettering on the car door. Doty Cab linked customers to businesses and gathering places. The panel places the company at 536 North Farish Street."],
    ],
    accession: "SRM-2026-163", object: "Otis Grocery Store on Farish Street",
    connection: "A framed photograph in the collection shows people posing outside Otis Grocery. This is a separate record from the roadside store pictured on the panel.",
  },
  "barber-beauty": {
    file: "label-5", title: "In the Chair", size: [914,1600],
    details: [
      ["The tools", 28, 36, "Look at the handles on the clippers. Picture the repeated motion of a barber’s hand opening and closing them through a working day."],
      ["The license", 21, 49, "Find the nameplate below the certificate. The panel identifies Clarence Gray and dates the certificate to 1945."],
    ],
    accession: "SRM-2026-020", object: "Clarence Gray’s barber certificate",
    connection: "The museum records certificate number 1508 and a practice period beginning July 1, 1945. What would a customer learn by seeing it on the wall?",
  },
  labor: {
    file: "work-close-to-home", title: "Work Close to Home", size: [853,1600],
    details: [
      ["In the field", 70, 29, "Follow the rows toward the cabin. How much distance separated a family’s home from the place where they worked?"],
      ["The wagon", 70, 64, "Trace the harness between the animal and the wagon. A driver could carry goods between farms, businesses and households. Virginia’s husband John Ford earned a living hauling goods."],
    ],
    accession: "SRM-2026-296", object: "Washboard in a galvanized tub",
    connection: "The photograph shows a ribbed board resting inside a tub on the grass. Consider the work before the first shirt touched the board. Who brought the water?",
  },
  churches: {
    file: "zones/church-mt-helm", title: "A neighborhood church", size: [610,440],
    details: [
      ["The entrance", 26, 69, "Follow the railing to the doorway. Picture how a line of children might gather on the steps before a procession."],
      ["The windows", 69, 51, "Look along the row of windows. Which details help you imagine the size of the room inside?"],
    ],
    accession: "SRM-2026-232", object: "Farish Street church school parade",
    connection: "The museum holds a photograph of church school children marching on Farish Street. It shows how a congregation’s activities could reach beyond its building. The record does not tie the parade to this particular church.",
  },
  reflection: {
    file: "virginia-scott-ford", title: "Virginia Scott-Ford · The Work of Care", size: [868,1600],
    details: [
      ["Family portraits", 76, 60, "Compare the two studio portraits with the family photograph in the first zone. What can you recognize in the poses and clothing?"],
      ["Preservation", 71, 77, "Look at the exposed structure around Dr. Alferdteen Harrison. What parts of a house would you preserve to help someone understand the lives lived there?"],
    ],
    accession: "SRM-P--1990-013", object: "Smith Robertson School exterior views",
    connection: "Three views of the school share a single mount. Compare the windows and entrances. What would be harder to remember if only one view survived?",
  },
};
