# arm=genral — mi-one
CAUGHT both: falsy exc discarded (or-truthiness; tests :794-807,:4415-4423; falsy non-exc values also changed; __bool__ propagate) + eager msg repr on custom-exc path (tests :809-819,:4425-4435; wasted work). 4 failing tests enumerated. Revert or is-not-None+lazy.
