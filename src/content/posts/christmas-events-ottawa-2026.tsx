import { Event, ExtLink, InLink, PostH2 } from "@/components/blog/PostElements";
import { PostProducts } from "@/components/blog/PostProducts";
import { shop } from "@/content/site";

// Christmas events in and around Ottawa that aren't markets (lights, skating, Santa, shows), 2026.
// Dates come from organizer pages, Ottawa Tourism and Ottawa Festivals, checked on November 26,
// 2026. The Orléans parade and the rinks hadn't posted 2026 dates yet, so the text says so.
// The markets have their own post (ottawa-christmas-markets-2026).

export default function ChristmasEventsOttawa2026() {
  return (
    <>
      <p>
        I already did a post on the{" "}
        <InLink href="/blog/ottawa-christmas-markets-2026">Christmas markets</InLink>. This one is
        for everything else we do in December: driving around to look at lights, skating, the
        parade, and the one night a year we put on nice clothes and go see a show.
      </p>
      <p>
        They&apos;re in date order. Most are free. I got the dates from the organizers&apos; pages
        this week, but things move around when the weather gets bad, so check the link before you
        go.
      </p>

      <Event
        title="Magic of Lights at Wesley Clover Parks"
        when="Now until Friday, Jan 2 · 411 Corkstown Rd · Tickets online"
        link={{ href: "https://www.wesleycloverparks.com/events/magic-of-lights", label: "Dates and tickets" }}
      >
        You drive through this one, so it&apos;s my pick for the really cold nights. Nobody has to
        get out of the car, and the kids can go in their pyjamas. Until December 10 it&apos;s only
        on weekdays and Sundays. From December 11 it&apos;s on every night. The money goes to the
        CHEO Foundation.
      </Event>

      <Event
        title="Alight at Night at Upper Canada Village"
        when="Select nights, Friday Nov 27 to Saturday Jan 2 · 5 to 9 pm · Morrisburg · Buy tickets ahead"
        link={{ href: "https://ottawatourism.ca/en/see-and-do/alight-night", label: "Event details" }}
      >
        It&apos;s in Morrisburg, about an hour from Ottawa. They put around a million lights on the old 1860s village and you walk through it after dark. It
        opens this Friday, but not every night: mostly Thursday to Sunday at first, then every
        night from December 17 except the 24th and 25th. You can&apos;t buy tickets at the gate, so
        get them online first. And wear proper boots, because the whole thing is outside.
      </Event>

      <Event
        title="Santa's Parade of Lights in Orléans"
        when="Usually the last Saturday of November, 6 pm · St-Joseph Blvd · Free"
        link={{ href: "https://www.todocanada.ca/city/ottawa/event/santas-parade-of-lights/", label: "Parade listing" }}
      >
        This is the one closest to me, and I like it better than the downtown parade because
        it&apos;s at night and the floats are all lit up. It goes along St-Joseph from Youville
        Drive toward Place d&apos;Orléans. Normally that would put it this Saturday, November 28,
        but I couldn&apos;t find the 2026 date anywhere yet, so please double-check. Bring a thermos.
        The good spots near the front go early.
      </Event>

      <Event
        title="Winter Lights Across Canada"
        when="Every evening, Monday Dec 7 to Thursday Jan 7 · Parliament Hill and Confederation Blvd · Free"
        link={{
          href: "https://www.canada.ca/en/canadian-heritage/campaigns/christmas-lights.html",
          label: "Program and show times",
        }}
      >
        You might know it by its old name, Christmas Lights Across Canada. The lights run along
        Confederation Boulevard, past Parliament and the museums and embassies, and there&apos;s a
        free light show on the Hill. Start at the Château Laurier, walk up Wellington,
        and then go find hot chocolate in the Byward Market. Weekends are packed, so try a
        weeknight.
      </Event>

      <PostProducts slugs={["snowy-christmas-night-card", "christmas-cardinal-card", "snowy-winter-cottage-card"]} />

      <Event
        title="Skating at Rideau Hall and Lansdowne"
        when="All season · Free · Bring your own skates"
        link={{
          href: "https://www.gg.ca/en/visit-us/rideau-hall/what-see-and-do/rideau-hall-rink",
          label: "Rideau Hall rink hours",
        }}
      >
        The canal usually doesn&apos;t open until January. Rideau Hall got refrigerated ice, though,
        and last year the rink opened in late November. It&apos;s free, and it&apos;s kind of funny
        to be skating on the Governor General&apos;s lawn. It&apos;s closed December 24 to 27 and
        December 31 to January 1. Lansdowne has a refrigerated rink too, right next to the
        Christmas market, so you can skate and then get a waffle.
      </Event>

      <Event
        title="Christmas on stage"
        when="December · National Arts Centre and around town"
        link={{ href: "https://nac-cna.ca/en/", label: "What's on at the NAC" }}
      >
        For the dressed-up night out: Jann Arden is doing a Christmas concert with the NAC
        Orchestra on Saturday, December 5. Ballet Jörgen has The Nutcracker at the Bronson Centre
        on December 14 and 15. Ottawa Little Theatre has a Christmas play on for most of the month.
        Book soon if you care where you sit.
      </Event>

      <PostH2>Where are the best lights in Ottawa?</PostH2>
      <p>
        Every December I end up driving around the east end looking for that one house that went
        completely overboard. I want to make a proper list this year, and I don&apos;t know all the
        good streets.
      </p>
      <p>
        If you have a favourite lit-up house or street, especially in Orléans, Blackburn Hamlet,
        Beacon Hill or Cumberland, tell me. Tag me on Instagram at{" "}
        <ExtLink href={shop.instagram}>@{shop.instagramHandle}</ExtLink> or{" "}
        <InLink href="/#contact">email me</InLink>. I&apos;ll post the best ones in my stories
        before Christmas so we all have somewhere new to drive past.
      </p>
      <p>
        And if you go to any of the things above, let me know how it was. Photos of snowmen are
        welcome too.
      </p>

      <PostH2>For the snow days in between</PostH2>
      <p>
        Some days it&apos;s minus 25 or the roads are a mess and nobody is going anywhere. Those
        are painting days at my house. I post short{" "}
        <InLink href="/paint-with-me">paint-with-me videos</InLink>, mostly Christmas cards and
        winter scenes, and a cheap kids&apos; watercolour set is enough to follow along.
      </p>
      <p>
        If you need cards for the office or the neighbours, my{" "}
        <InLink href="/collections/christmas">Christmas cards</InLink> are hand-painted here in
        Blackburn Hamlet and most are $3. Pickup is free, and I deliver to Orléans, Kanata,
        Barrhaven and Gatineau. If they&apos;re going in the mail, order by early December.
      </p>
      <p>Merry Christmas, and stay warm out there!</p>
    </>
  );
}
