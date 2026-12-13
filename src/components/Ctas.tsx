import type { JSX } from "solid-js";
import { DiscordLogo } from "./icons";
import { DISCORD, EARLY_ACCESS_URL } from "~/lib/site";
import { appUrl } from "~/lib/track";

/**
 * The page's two calls to action, written once.
 *
 * WHY "GET EARLY ACCESS" AND NOT "JOIN THE WAITLIST" — OR "TRY FREE".
 * The button leads to the same email form on app.radious.ai/waitlist it
 * always did. "Waitlist" names the cost (you wait); "early access" names
 * what you are getting, and being early is the position the destination
 * page already sells ("You're early. Good."). "Try free" was the other
 * candidate and is the stronger verb, but it would be a promise the next
 * screen breaks: nobody can try anything until they are invited, and a
 * CTA that lands somewhere other than where it said loses the visitor at
 * the exact moment they had decided to act.
 *
 * WHY "JOIN" + THE DISCORD MARK. The beta lives in the Discord; showing
 * the logo says where the button goes before it is pressed, so the word
 * "beta" no longer has to carry it. The accessible name still says it in
 * full, because a screen reader cannot read a logo.
 *
 * The umami event names keep their old `waitlist-*` / `discord-*`
 * spellings on purpose: renaming them would split every funnel in the
 * dashboard at the day of this change.
 */

type CtaProps = {
  /** The pill class and its padding (`cta …` or `cta-ghost …`). */
  class: string;
  /** The umami event, e.g. `waitlist-hero`. */
  event: string;
  /** Wording override; the default is the page-wide label. */
  children?: JSX.Element;
};

/** The early-access (waitlist) button. */
export function EarlyAccessLink(props: CtaProps): JSX.Element {
  return (
    <a href={appUrl(EARLY_ACCESS_URL)} class={props.class} data-umami-event={props.event}>
      {props.children ?? "Get early access"}
    </a>
  );
}

/** "Join" followed by the Discord mark: the founding-beta button. */
export function JoinDiscordLink(props: CtaProps): JSX.Element {
  return (
    <a
      href={DISCORD}
      rel="noopener"
      class={props.class}
      data-umami-event={props.event}
      aria-label="Join the beta on Discord"
      title="Join the beta on Discord"
    >
      {props.children ?? "Join"}
      <DiscordLogo size={22} class="h-[1.15em] w-auto shrink-0" />
    </a>
  );
}
