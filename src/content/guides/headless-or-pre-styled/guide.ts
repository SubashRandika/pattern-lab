import type { Guide } from '@/content/schema'

const preStyled = 'Pre-styled components'
const headless = 'Headless components'

export const guide: Guide = {
  id: 'headless-or-pre-styled', slug: 'headless-or-pre-styled', title: 'Headless or pre-styled components?',
  summary: 'Your app needs dialogs and menus. Should they come with a finished look, or without any, so that you give them your own?',
  figure: [
    { shape: 'frame', box: [8, 24, 80, 80] }, { shape: 'square', box: [26, 42, 44, 44] },
    { arrow: [94, 64, 112, 64] },
    { shape: 'square', box: [120, 42, 44, 44] }, { shape: 'circle', box: [152, 20, 34, 34] },
  ],
  reviewed: '2026-12-25',
  cast: { square: ['LabelDialog'], circle: ['CrownCap'], triangle: ['ConfirmDialog'], frame: ['AgeCheck'] },

  scenario: [
    { type: 'prose', text: 'A small brewery opens a shop on the web, and two people build it. The shop needs a dialog that asks for the age, a menu for the account, and a choice of three delivery days. One of the two installs a pre-styled library, and after an hour the age check works:' },
    { type: 'code', sample: 'age-check.tsx', marks: [7, 14] },
    { type: 'prose', text: 'Then the designer sends a drawing. The dialog looks like the label of a bottle: brown, with square corners, a crown cap that stands out over the upper edge, and the buttons one below the other. Every part of the shop will look like this. Is the library still the right one?' },
  ],

  approaches: [
    {
      name: preStyled, sample: 'pre-styled.tsx', marks: [5, 8], lesson: 'component-library-architecture',
      solves: 'Behaviour and look come together, and everything fits together from the first hour. The library has settings for what most apps want to change. Here, `Look` sets the colour and the corners.',
      limits: [
        'The library has no setting for a crown cap that stands out. So the shop overrules the inside of `ConfirmDialog`, by names that the next version may change.',
        'The menu and every later component have to be overruled as well.',
        'With the settings alone, the shop looks much like any other that uses the library.',
      ],
    },
    {
      name: headless, sample: 'headless.tsx', marks: [10, 12], lesson: 'headless-components',
      solves: 'The library brings the keys, the focus and the roles, and no look. The crown cap stands where the designer wants it, and there is nothing to overrule. This one is from Radix UI.',
      limits: [
        'Without your classes, it is plain text and two plain buttons. The look of the first dialog takes much longer than an hour.',
        'You take care of what a finished look includes: contrast, a visible focus, small screens.',
        'Written out in every page, as here, the look soon differs from page to page.',
      ],
    },
  ],

  differences: [
    { about: 'After the first hour', values: ['It works, and looks finished', 'It works, and looks like nothing yet'] },
    { about: 'Another colour', values: ['One setting', 'A change in your own classes'] },
    { about: 'A crown cap over the edge', values: ['Overrule the inside', 'Write it where it belongs'] },
    { about: 'Keys, focus and roles', values: ['From the library', 'From the library'] },
    { about: 'Contrast and small screens', values: ['From the library, as long as you keep its look', 'Your work'] },
    { about: 'What a new version can change', values: ['The behaviour and the look', 'The behaviour'] },
  ],

  decide: [
    { id: 'own', ask: 'Does the app need a look of its own?', answers: [
      { text: 'No, it should be tidy and work', choose: preStyled, because: 'You get a look that somebody has thought through, and the time goes into the app. Tools for your own staff are often like this.', approaches: [preStyled] },
      { text: 'A little: our colours, corners and font', to: 'settings' },
      { text: 'Yes, there are drawings for it', to: 'browser' },
    ] },
    { id: 'settings', ask: 'Can you build your most unusual component with the settings of the library alone?', answers: [
      { text: 'Yes, we have tried it', choose: `${preStyled}, with your settings`, because: 'If the hardest one works without overruling anything, the others will too.', approaches: [preStyled] },
      { text: 'No', to: 'browser' },
    ] },
    { id: 'browser', ask: 'Does the browser have an element that does the work?', answers: [
      { text: 'Yes, such as radio buttons or a `<select>`', choose: 'The element of the browser, with your classes', because: 'It has the keys and the roles already. There is no library to install or to keep up to date.', approaches: [] },
      { text: 'No, for example a menu with arrow keys', to: 'care' },
    ] },
    { id: 'care', ask: 'Will somebody write the look, and take care of it later?', answers: [
      { text: 'Yes', to: 'apps' },
      { text: 'No, nobody has the time', choose: `${preStyled}, and fewer wishes`, because: 'A look that nobody takes care of is worse than one that others have too. Use the settings, and leave out what they cannot do.', approaches: [preStyled] },
    ] },
    { id: 'apps', ask: 'How many apps will have this look?', answers: [
      { text: 'One', choose: `${headless}, dressed once in your app`, because: 'One component of your own gives each part its look. The pages use only that, so the look is in one place.', approaches: [headless] },
      { text: 'Several', choose: `${headless}, dressed once in a package`, because: 'The apps share your dressed components and not the parts. The package is more work, and pays when a change has to reach every app.', approaches: [headless] },
    ] },
  ],

  recommendation: [
    { type: 'prose', text: 'For the brewery, **headless components, dressed once**. The look is what makes the shop its own, and the library would have to be overruled in every component. But the two do not write the parts into their pages. They write one dialog for the shop:' },
    { type: 'code', sample: 'label-dialog.tsx', marks: [14, 15] },
    { type: 'prose', text: '`LabelDialog` takes the same props as `ConfirmDialog` did. So `AgeCheck` stays as it was at the beginning, and only the import and the name of the dialog change. The pages are as short as with a pre-styled library, and the look belongs to the shop.' },
    { type: 'prose', text: 'The menu for the account gets a component of its own in the same way. The delivery day needs no library: three radio buttons do it, and their labels can look like anything.' },
  ],
  unless: [
    'If the brewery built a tool for its own storehouse, the pre-styled library would be right. Nobody there needs a crown cap.',
    'If the age check were the only such component, the browser’s `<dialog>` would be enough. Escape closes it, so the shop would have to prevent that.',
    'If there is no time to dress the parts yourself, there is a way between the two. Some collections, such as shadcn/ui, give you dressed components as code to copy into your app. You can change every line, and you also have to take care of every line.',
  ],

  references: [
    { title: 'Radix UI: Alert Dialog', url: 'https://www.radix-ui.com/primitives/docs/components/alert-dialog' },
    { title: 'Radix UI: Styling', url: 'https://www.radix-ui.com/primitives/docs/guides/styling' },
    { title: 'MDN: The dialog element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog' },
  ],
}
