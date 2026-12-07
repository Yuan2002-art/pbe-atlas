/* ===========================================================================
   Model 01's overview image — the partnership, drawn.

   WHY THIS IS DRAWN AND NOT A PHOTOGRAPH

   The art direction the owner selected is a white race car on black. The
   image originally supplied for it could not be published: it shows a
   Nike-liveried Formula 1 car, no such car exists, Nike is aligned with
   no team, and the article it was cited from does not contain it. A
   convincing picture of a thing that does not exist is the exact failure
   this project's first standing rule was written against — so the
   direction is kept and the picture is made rather than borrowed.

   WHAT IS IN IT, AND WHAT IS DELIBERATELY NOT

   A generic open-wheel racing car in profile, and a person standing
   beside it at true relative scale. Nothing else. No livery, no number,
   no sponsor, no team colour, no Nike mark and no Formula 1 mark — the
   car is a type of object, not anybody's car, and that is what makes it
   publishable.

   The figure is the whole reason this is a partnership image rather than
   a motorsport image. Four of the five commissions in Model 01 argue the
   same thing in different words — the human behind the speed, people
   before merchandise, culture as the door. A car alone says Formula 1.
   A car with a person beside it, drawn at the size a person actually is
   against a Formula 1 car, says what the partnership is about and says
   it before anybody reads a caption.

   ONE GREEN LINE, and it is the ground. Signal Green is TLR's accent and
   its only job here is to mark the drawing as TLR's own.

   THE STAMP IS INSIDE THE viewBox. A caption can be cropped out of a
   screenshot; a line in the picture cannot. Same rule as every
   conceptual drawing in `src/design`.
   =========================================================================== */

/* Scene geometry. The car is drawn to roughly 5.5 m long and 1.0 m tall at
   the airbox; the figure is 1.7 m, which is the same height `Figure` uses
   everywhere else in this project. 1 m = 150 units, so the proportion
   between the two is the argument and not a drafting accident. */
const M = 150;
const GROUND = 430;
const y = (metres: number) => GROUND - metres * M;
const x = (metres: number) => 120 + metres * M;

/** A standing person, in the same white as the car. Drawn to a height in
 *  metres, for the same reason `design/Axon.tsx` does: a figure that is a
 *  fixed number of pixels is not a scale reference, it is decoration. */
function Figure({ atM, heightM = 1.7 }: { atM: number; heightM?: number }) {
  const cx = x(atM);
  const top = y(heightM);
  const h = heightM * M;
  /* Proportions off the height, not off the drawing. The first version
     was a ball on a rectangle and read as a bollard, which is useless:
     this figure is the only scale reference in the picture, so it has to
     be unmistakably a person before it can tell anybody how big the car
     is. Shoulders, a waist, and two legs with daylight between them are
     the three things that do that. */
  const headR = h * 0.105;
  const shoulderY = top + h * 0.27;
  const hipY = top + h * 0.54;
  const crotchY = top + h * 0.62;
  const sw = h * 0.1;
  const hw = h * 0.075;
  const leg = h * 0.058;
  const gap = h * 0.016;
  return (
    <g className="pp__fig">
      <circle cx={cx} cy={top + headR} r={headR} />
      <path
        d={[
          `M ${cx - sw} ${shoulderY}`,
          `Q ${cx} ${shoulderY - h * 0.055} ${cx + sw} ${shoulderY}`,
          `L ${cx + hw} ${hipY}`,
          `L ${cx + leg} ${GROUND}`,
          `L ${cx + gap} ${GROUND}`,
          `L ${cx + gap} ${crotchY}`,
          `L ${cx - gap} ${crotchY}`,
          `L ${cx - gap} ${GROUND}`,
          `L ${cx - leg} ${GROUND}`,
          `L ${cx - hw} ${hipY}`,
          "Z",
        ].join(" ")}
      />
    </g>
  );
}

export function PartnershipPlate({ className }: { className?: string }) {
  /* The car, read back to front: rear wing, engine cover rising to the
     airbox, cockpit and halo, sidepod, chassis, nose cone, front wing.

     It is ONE silhouette plus its wings and wheels, not a set of parts
     laid near each other. The first version drew each piece separately
     and they read as floating shapes — a long blob with a stick at one
     end — because nothing overlapped anything. The body path now runs
     from the rear bulkhead along the floor and back, the nose reaches
     into the front wing, and the wheels sit on top as rings. */
  const rearWheel = { cx: x(1.45), cy: y(0.36), r: 0.36 * M };
  const frontWheel = { cx: x(4.3), cy: y(0.36), r: 0.36 * M };

  const body = [
    `M ${x(0.95)} ${y(0.3)}`,
    `L ${x(0.95)} ${y(0.62)}`,
    `L ${x(1.6)} ${y(0.7)}`,
    `L ${x(2.25)} ${y(0.86)}`,
    `Q ${x(2.55)} ${y(1.02)} ${x(2.8)} ${y(0.86)}`,
    `L ${x(2.95)} ${y(0.7)}`,
    `L ${x(3.55)} ${y(0.66)}`,
    `Q ${x(3.9)} ${y(0.64)} ${x(4.05)} ${y(0.52)}`,
    `L ${x(4.45)} ${y(0.46)}`,
    `Q ${x(4.9)} ${y(0.46)} ${x(5.15)} ${y(0.34)}`,
    `L ${x(5.5)} ${y(0.3)}`,
    `L ${x(5.5)} ${y(0.16)}`,
    `L ${x(4.6)} ${y(0.09)}`,
    `L ${x(1.15)} ${y(0.07)}`,
    "Z",
  ].join(" ");

  /* The sidepod flanks the driver: inlet face forward, tapering to the
     rear. Overlapping the body on purpose — in profile they are one
     shape, and drawing a gap there is drawing a car that comes apart. */
  const sidepod = [
    `M ${x(1.7)} ${y(0.08)}`,
    `L ${x(1.8)} ${y(0.45)}`,
    `Q ${x(2.6)} ${y(0.58)} ${x(3.3)} ${y(0.6)}`,
    `L ${x(3.45)} ${y(0.55)}`,
    `L ${x(3.45)} ${y(0.08)}`,
    "Z",
  ].join(" ");

  const plate = (x0: number, x1: number, y0: number, y1: number) =>
    `M ${x(x0)} ${y(y0)} H ${x(x1)} V ${y(y1)} H ${x(x0)} Z`;

  return (
    <svg
      className={`pp ${className ?? ""}`}
      viewBox="0 0 1200 500"
      role="img"
      aria-label="A conceptual drawing by TLR: a generic open-wheel racing car in profile, in white on black, with a person standing beside it at true relative scale."
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect className="pp__ground-plate" x="0" y="0" width="1200" height="500" />

      {/* The floor. The one green line in the drawing. */}
      <line className="pp__line" x1="40" y1={GROUND} x2="1160" y2={GROUND} />

      <g className="pp__car">
        {/* Rear wing: two planes, an endplate and a support pylon. */}
        {/* The endplate is at the BACK of the wing, not the front. Put
            inboard it read as a bracket holding two shelves. */}
        <path d={plate(0.1, 0.24, 1.02, 0.45)} />
        <path d={plate(0.2, 1.1, 1.0, 0.88)} />
        <path d={plate(0.26, 1.02, 0.83, 0.76)} />
        <path d={plate(0.6, 0.72, 0.88, 0.6)} />

        <path d={body} />
        <path d={sidepod} />

        {/* Front wing, ahead of the front wheel and close to the ground.
            Its main plane runs back under the nose, so the two meet. */}
        {/* The main plane runs BACK UNDER the nose — they overlap over
            half a metre, so the two read as one assembly. Drawn apart,
            the wing floated at the front of the car like a dropped bar. */}
        <path d={plate(4.9, 5.85, 0.17, 0.07)} />
        <path d={plate(5.1, 5.75, 0.3, 0.23)} />
        <path d={plate(5.72, 5.85, 0.45, 0.02)} />

        {/* The halo over the cockpit opening. */}
        <path
          className="pp__halo"
          d={`M ${x(2.95)} ${y(0.72)} Q ${x(3.25)} ${y(0.98)} ${x(3.62)} ${y(0.68)}`}
        />

        {/* Wheels as rings, so the black reads through them and the car
            does not become a solid slab. */}
        <circle className="pp__tyre" {...rearWheel} />
        <circle className="pp__tyre" {...frontWheel} />
        <circle className="pp__hub" cx={rearWheel.cx} cy={rearWheel.cy} r={0.13 * M} />
        <circle className="pp__hub" cx={frontWheel.cx} cy={frontWheel.cy} r={0.13 * M} />
      </g>

      {/* The person, at full height beside the car. The comparison is the
          argument: a Formula 1 car is chest-high on somebody standing. */}
      <Figure atM={6.5} />

      {/* The stamp, inside the frame. */}
      <text className="pp__stamp" x="40" y="478">
        Conceptual drawing by TLR · a generic open-wheel car, not any team&rsquo;s · no
        Nike or Formula 1 marks
      </text>
    </svg>
  );
}
