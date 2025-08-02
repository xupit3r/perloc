const world = 'world';

type coordinate = {
  x: number,
  y: number
}

type position = {
  height: number,
  width: number,
  corners: {
    topLeft: coordinate,
    topRight: coordinate,
    bottomLeft: coordinate,
    bottomRight: coordinate
  }
}

type node = {
  dom: any,
  position: position
}

// simple function to retrieve and return a position
// as provided by the application of the style rules
// for the page.
const perceivedPosition = function (node: node): position {
  const box = node.dom.getBoundingClientRect();
  // available: left, top, right, bottom, x, y, width
  return {
    height: box.x,
    width: box.y,
    corners: {
      topLeft: { 
        x: 0,
        y: 0
      },
      topRight: { 
        x: 0,
        y: 0
      },
      bottomLeft: { 
        x: 0,
        y: 0
      },
      bottomRight: { 
        x: 0,
        y: 0
      }
    }
  }
}

/**
 * given a point to use as a reference and all other points
 * in the DOM space, this function will return a list of 
 * nodes sorted by relative position to the reference point
 * 
 * 
 * @param me the element for whose position we will use as
 * our observation point
 * @param others all other elements
 * @returns an array of nodes sorted by relative position
 * to the "me" node
 */
export function perloc(me: node, others: node[]): node[] {
  return [{
    dom: {},
    position: perceivedPosition(me)
  }];
}