import type { JSX } from "solid-js";
import { DISCORD, SIGN_UP_URL } from "~/lib/site";
import { appUrl } from "~/lib/track";

/**
 * The page's two calls to action, written once.
 *
 * WHY "TRY FREE". Anyone can sign up, and the Free plan behind the button
 * costs nothing and asks for no card, so the label is a promise the next
 * screen keeps. What Free does NOT include (hosts of your own) is said
 * right under the hero buttons, not discovered after signing up. The
 * paid cards in Pricing say "Get started" instead: "Try free" on a card
 * with a price on it would promise a trial that does not exist.
 *
 * WHY JUST "DISCORD". The beta lives in the Discord, so naming the place
 * says where the button goes before it is pressed. The accessible name
 * spells out what happens there for screen readers.
 *
 * The umami events are `signup-*` and `discord-*`. `signup-*` replaced
 * `waitlist-*` when sign-up opened: the click now starts an account, so
 * the two are different numbers and must not be read as one line.
 */

type CtaProps = {
  /** The pill class and its padding (`cta …` or `cta-ghost …`). */
  class: string;
  /** The umami event, e.g. `signup-hero`. */
  event: string;
  /** Wording override; the default is the page-wide label. */
  children?: JSX.Element;
};

/** The sign-up button. */
export function TryFreeLink(props: CtaProps): JSX.Element {
  return (
    <a href={appUrl(SIGN_UP_URL)} class={props.class} data-umami-event={props.event}>
      {props.children ?? "Try free"}
    </a>
  );
}

/** The founding-beta button: plain "Discord". */
export function DiscordLink(props: CtaProps): JSX.Element {
  return (
    <a
      href={DISCORD}
      rel="noopener"
      class={props.class}
      data-umami-event={props.event}
      aria-label="Join the beta on Discord"
      title="Join the beta on Discord"
    >
      {props.children ?? "Discord"}
    </a>
  );
}
