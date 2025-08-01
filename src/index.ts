const world = 'world';

type position = {
  x: number,
  y: number
}

type node = {
  dom: object,
  position: position
}

// simple function to retrieve and return a position
// as provided by the application of the style rules
// for the page.
const perceivedPosition = function (node: node): position {
  return {
    x: 0,
    y: 0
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
    position: {
    x: 0,
    y: 0
  }}];
}