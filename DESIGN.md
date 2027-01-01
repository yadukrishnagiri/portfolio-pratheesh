---
name: Expert Home Physiotherapy
description: Calm, clear information for UK home physiotherapy
colors:
  ink: "#153732"
  muted: "#555d5a"
  line: "#d7e3de"
  light: "#f1f6f4"
  accent: "#20665b"
  primary: "#125b50"
  dark: "#27302d"
  white: "#ffffff"
typography:
  display:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "clamp(2.5rem, 4vw, 4.4rem)"
    fontWeight: 600
    lineHeight: 1.09
    letterSpacing: "-0.035em"
  body:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
rounded:
  button: "8px"
  panel: "18px"
  photo: "20px"
spacing:
  section: "72px"
  tablet: "56px"
  phone: "40px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    rounded: "{rounded.button}"
    padding: "14px 19px"
---

## Overview

The site is a quiet, modern information page for people considering physiotherapy at home with Johnson George. White and light grey surfaces, deep green text, thin rules and a muted eucalyptus accent create a clear reading order. DM Sans is the only typeface. The hero photograph is illustrative and does not depict Johnson or an actual patient.

The hero introduces everyday mobility goals and gives one clear booking action. Confirmed services expand on demand, while professional credentials, coverage and direct contact options establish trust without inventing unconfirmed appointment terms.

The service-area section pairs four enquiry locations with an interactive regional map. Selecting a town focuses the map. Tiles use muted colours, while the availability note and OpenStreetMap credit remain visible.

Motion is limited to small hover and disclosure transitions, with a reduced-motion override. On narrow screens, the content becomes a single column and the navigation becomes an accessible toggle.

## Colors

- Ink: `#153732`
- Muted text: `#555d5a`
- Line: `#d7e3de`
- Light surface: `#f1f6f4`
- Accent: `#20665b`
- Dark contact surface: `#27302d`

The hero uses the supplied, AI-enhanced photograph in public/images/home-mobility.jpg.

## Typography

DM Sans provides a direct, modern voice. Large headings carry the hierarchy; explanatory copy stays at a comfortable measure.

## Layout

Desktop sections pair concise introductions with detailed content. The area directory sits beside the map. Mobile uses a single column with the map before the location rows.

## Components

Services and FAQs use native disclosure elements. Pending practice details use quiet labels, and the contact area avoids inactive links.
