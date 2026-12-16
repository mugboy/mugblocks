# Extension Design Guidelines

This document provides guidelines for the design of Scratch extensions.

An extension is a set of Scratch coding blocks that adds functionality to the language, including hardware
(connecting to external sensors and robotics kits), and software (connecting to web APIs, adding multimedia features
like video, animation, sound, and other coding tools).

This document covers:

- [Prototype or production?](#prototype-or-production)
- [Scratch Design Philosophy](#scratch-design-philosophy)
- [Block Design](#block-design)
- [Block Behavior](#block-behavior)
- [Extension Behavior](#extension-behavior)

For how to write the code, see [Making Your Own Scratch Extension](making-extensions.md) and the
[extension specification](extensions.md).

## Prototype or production?

Some of these guidelines are strict because they assume the extension will be released as an official part of
Scratch, where it has to work in many languages, on many devices, for millions of children. If
you are prototyping, they are not all required. Sections marked **Production only** can be skipped when prototyping. They cover localization, rate limiting, stability, compatibility, firmware checks, and web API communication.

## Scratch Design Philosophy

### Constructionism

The design of Scratch is grounded in a learning philosophy, originating with Seymour Papert, called Constructionism.
This is the idea that learners construct their own knowledge, and learn deeply when they create things they care
about (see the book *Mindstorms: Children, Computers, And Powerful Ideas*).

### The House Metaphor

We use a house metaphor to shape the design of creative tools:

- **Low floor:** Provide a low barrier to entry, so it's easy to get started.
- **High ceiling:** Make it possible to create more complex projects.
- **Wide walls:** Support a wide variety of interests and projects.

### Prioritizing the low floor

The features that support low floors, high ceilings, and wide walls are often in tension with each other. We need to
make difficult compromises, and prioritize the low floor above other goals.

### Designing for Tinkerability

We design for learning by tinkering, which means learning by trying things, playfully exploring, and doing open-ended
exploration to get new ideas. Designing for tinkerability (see the paper *Designing for Tinkerability* by Mitchel
Resnick and Eric Rosenbaum) includes:

- **Immediate feedback:** You can try something and find out what it does immediately.
- **Visible state:** You can see what's happening inside the system.
- **Easy to start:** Setup time is minimized, and you can start anywhere.
- **Easy to combine:** All the parts work with all the other parts, so you can connect anything to anything else.
- **Open exploration:** The design embeds possibilities for a wide variety of projects.

## Block Design

What does it look like to design blocks using our Scratch design philosophy? This section covers design
considerations for creating a set of extension blocks.

### Types of blocks

- **Hat blocks** go at the top of a stack, and start the stack of blocks running when something happens, such as
  when you click the green flag, press a key, or click on a sprite.

  ![when green flag clicked](images/extension-design-guidelines/hat.svg)

- **Command blocks** cause something to happen, such as moving a sprite or playing a sound.

  ![move 10 steps](images/extension-design-guidelines/command.svg)

- **Reporter blocks** output a number or text string. They can be plugged into the input of another block.

  ![size](images/extension-design-guidelines/reporter.svg)

- **Boolean reporter blocks** are a special type of reporter with a hexagonal shape that only reports "true" or
  "false". A boolean reporter can be plugged into any input. Some inputs are hexagonal shaped, like the one on the
  "if" block, because they only accept boolean reporters.

  ![key space pressed?](images/extension-design-guidelines/boolean.svg)

There are a few other types of blocks, but they are not normally included in extensions:

- **C and E blocks:** The "forever" and "if" blocks are what we call "C blocks", because they have a C shape where
  you can plug in a stack of blocks. The "if/else" block is called an "E block" due to its shape with two places to
  plug in a stack.
- **End cap:** This is a special command block without a bottom connector, so it ends the stack. In the core blocks,
  the "stop all" block is an example of this.
- **Custom blocks:** Users can make their own blocks using the "make a block" button in the "my blocks" category.
  Extensions can't create or modify these custom blocks.
- **Variables & lists:** Users can create variables and lists using the buttons in the "variables" category.
  Extensions can't create or modify variables and lists.

### The set of blocks

#### First thing first

**The first block that appears at the top of the menu should be one that is simple, understandable and fun**, because
it is often the one that people try first.

- For extensions that are primarily about output, this is often a command block that makes something visible happen
  immediately. In the LEGO WeDo extension, the first block turns a motor on for one second:

  ![turn motor on for 1 seconds](images/extension-design-guidelines/first-block-output.svg)

- For extensions that are primarily about input, this is often a hat block that lets you detect something easy to
  trigger. In the Video Sensing extension, the first block is a hat block that detects video motion on the sprite:

  ![when video motion > 10](images/extension-design-guidelines/first-block-input.svg)

#### Small-ish number of blocks

- **Sweet spot:** We look for a compromise between size and generativity. In other words, the "sweet spot" is a
  small number of blocks that support a wide variety of creative projects. It can take several iterations of
  prototyping and testing with children to find this sweet spot.
- **A dozen or so blocks:** Generally, extensions should be a maximum of a dozen or so blocks. Ideally, at the
  minimum browser height of the Scratch editor, they are all visible at once in the menu when the extension is
  selected.
- **Not everything:** It can be tempting to include all the functionality available for a device or service. Look
  for a compromise that keeps the set of blocks small, providing just those features that create the most
  possibilities in combination with the many other features of Scratch, such as animation, sound, and interactivity.
- **Not the only thing:** In many cases, a Scratch extension is just one of the available ways to program or
  interact with a device or service, and it's useful to remember that kids may have other options, especially for
  advanced functionality. For example, the micro:bit can be programmed in several ways with different languages
  outside of Scratch. The Scratch extension for micro:bit does not provide access to all of its features, but focuses
  on those that are simplest to understand and combine with core Scratch functionality.

#### Groupings

In a few extensions, we use spacers to create groupings of blocks that are related. For extensions with larger
numbers of blocks, we omit them to make more blocks visible at a time.

### Choosing blocks

#### Using both "set" and "change"

Some command blocks have a numeric input that sets a state variable inside the extension, such as motor speed, music
tempo, or pen color. We often provide both a "set" block (such as "set pen color to 50") and a "change" block
(such as "change pen color by 10").

![change pen color by 10, and set pen color to 50](images/extension-design-guidelines/set-and-change.svg)

- When using both "set" and "change", we put "change" first in the menu, because it is more understandable. If you
  click that one, it will do something (as opposed to "set", which may be setting the value to the value it's already
  at).
- The "change" block might seem redundant, so why do we sometimes include it? The "change" block lets you make very
  concise but expressive programs. For example, if you want to make a drawing where the color changes continuously,
  you can use `change pen [color] by (10)` inside a forever loop.
- You could of course do the same thing by setting the pen color using a variable and a "+" block, but it takes more
  blocks.
- Using reporters in inputs of other blocks is more conceptually advanced, so the "change" block may be more
  accessible to beginners.

#### Using both hats and reporters

In some cases where the extension includes a reporter block that shows a sensor value, from e.g. a distance sensor,
we also include a corresponding hat block. This hat block makes it easy to make a program that triggers when the
sensor value crosses a threshold. For example, the LEGO EV3 extension has both a distance reporter and a hat:

![when distance < 5, and distance](images/extension-design-guidelines/hat-and-reporter.svg)

### Wording

#### Short and simple

- We use common words instead of technical terms, where possible, and shorter words rather than longer ones. This is
  to help children read and understand the blocks, and to make them easier to translate.
- For example, instead of "enable video," the block says "turn video on":

  ![turn video on](images/extension-design-guidelines/turn-video-on.svg)

- We try to keep the wording short to keep each block from becoming too wide to display its full width in the blocks
  menu. There are some exceptions to this, but we avoid it as much as possible.

#### Consistent with existing blocks

- When adding a block with a similar behavior to an existing one, we try to make them consistent in both wording and
  functionality. Make sure to look both in the other extensions and in the core blocks for something similar, when
  deciding on wording.
- For example, we have multiple extensions for devices with accelerometers. Each provides a "when tilted" block.

  ![when tilted any, in the micro:bit, LEGO WeDo, LEGO BOOST and Force and Acceleration extensions](images/extension-design-guidelines/when-tilted.svg)

#### Grammar

- **Command blocks are imperatives, starting with a verb.**
  - Usually there is no subject, just a verb and an object.
  - Some examples: "speak hello", "turn motor on", "set instrument to piano".

    ![speak hello, turn motor on, and set instrument to (1) Piano](images/extension-design-guidelines/command-grammar.svg)

  - Exceptions:
    - The pen blocks `pen down` and `pen up`. These commands originate in the LOGO language, a predecessor to
      Scratch.
    - Some motor blocks start with a motor port selection menu, such as `motor [A] turn this way for (1) seconds`.
      We put the motor port selection first on all such blocks to make them consistent with each other.
- **Hat blocks start with "when", and use past tense verbs.**
  - Examples: `when button pressed`, `when moved`, `when tilted`.
  - When the verb phrase refers to the entire hardware device, the subject is omitted. For example, "when shaken"
    means "when the micro:bit is shaken". The icon on the left side of each extension block helps identify the
    device.
  - When the verb phrase is specific to a part of the hardware device, the subject is included, such as "when button
    pressed".
- **Reporter blocks use nouns.**
  - Such as `distance`, `brightness`, `tempo`, `language`.
  - These can report either numeric values or strings.
- **Boolean reporters use question marks.**
  - Such as `button pressed?`, `tilted left?`.

#### Localization

> **Production only.** You can skip this section when prototyping (see
> [Prototype or production?](#prototype-or-production)).

- All text strings used by the extension should be localized, meaning they are wrapped in a call to a function that
  retrieves the localized version.
- Avoid wording that could cause difficulty for translators, such as obscure or idiomatic words or phrases.
- Some text is excluded from localization, such as brand names that are not normally translated, like "micro:bit"
  and "LEGO."

#### Inline icons

- Consider including inline icons, inserted into the text on a block (note that these are distinct from the
  "extension icon" which always goes before the text). Inline icons can help keep blocks short by replacing long
  words, make blocks easier to quickly recognize, and make localization simpler.
- Current examples include the "turn" blocks (which show a clockwise or counterclockwise arrow) and the "when green
  flag clicked" block.

  ![when green flag clicked, turn clockwise 15 degrees, and turn counterclockwise 15 degrees](images/extension-design-guidelines/inline-icons.svg)

### Inputs

#### Types of inputs

- **String:** Text input.

  ![speak hello](images/extension-design-guidelines/input-string.svg)

- **Number:** Numeric input, where non-numeric inputs do not make sense.

  ![set tempo to 60](images/extension-design-guidelines/input-number.svg)

- **Menu:** A drop-down menu of string inputs. Here the menu offers color, saturation, brightness and transparency.

  ![set pen color to 50](images/extension-design-guidelines/input-menu.svg)

- **Custom menu:** Custom UI for selecting things like colors (the pen color picker), musical notes (the piano
  keyboard on `play note (60) for (0.25) beats`), and LED grids (the micro:bit `display` block).

#### Labeling units

- In some cases we do label units on block inputs, such as percent (%) and seconds. In these cases the label is
  helpful to make the meaning of the input clearer:

  ![motor A set power 100 %, and turn motor A for 1 seconds](images/extension-design-guidelines/units-labeled.svg)

- In most cases we do not label units on block inputs. This might be because the unit itself is fairly technical
  ("pixels" or "beats per minute"), or arbitrary (such as a distance sensor that doesn't report a typical measurement
  like centimeters). In those cases, adding the unit may make the block more confusing. Here are some examples:
  - `set pen size to (1)` (pixels)
  - `set tempo to (60)` (beats per minute)
  - `when distance < (5)` (arbitrary units)

#### Default values for inputs

- The default input value on a block should be chosen to make it do something quick, straightforward, and
  interesting when you click on it (see "immediate feedback" above).
- Examples include the micro:bit "display" block, which shows a heart, and these:

  ![speak hello, and play note 60 for 0.25 beats](images/extension-design-guidelines/default-values.svg)

- The default value should generally not be empty or "null".
- Some of our core blocks dynamically update their default values, such as the "go to x: y:" block, which updates to
  match the sprite's current position. Generally, extensions should not dynamically update the default values of
  inputs.

#### Number of inputs

Blocks should have a maximum of two inputs. Generally, they should have as few inputs as possible. One exception
exists in the core blocks: `glide (1) secs to x: (0) y: (0)`.

If you have several parameters to set, consider these options:

- **Eliminate or hide some parameters.** Carefully chosen defaults can sometimes provide the best experience. Do kids
  need all the options, or is there a smaller set that still offers a wide range of possibilities?
  - For example, the micro:bit "display" block does not have a time input. Instead, we chose a reasonable default.
    You can always increase the delay using "wait" blocks.
- **Make a block for each input**, rather than combining them on a single block with multiple inputs. This makes
  each block shorter and simpler.
- **Use a menu that lets you select a parameter** to set. This only works if the parameters are similar: they have
  similar ranges, and either the same units or unlabeled units. One example is the `set pen [color] to (50)` block,
  whose menu selects among color, saturation, brightness and transparency.

### Menus

#### Droppability

A "droppable" menu allows you to drag and drop a reporter block onto the menu input, to replace its value.

- For example, the music extension instrument can be set using a variable reporting a number (e.g. 5, for electric
  guitar), instead of selecting a menu item. The menu in this case displays both numbers and names.

  ![set instrument to (1) Piano, and set instrument to a variable named instrument number](images/extension-design-guidelines/droppable-menu.svg)

- The property is referred to as `acceptReporters` in the extension code.
- The official Scratch 3.0 extensions were created before the "non-droppable" option was available for extensions,
  so they are all "droppable." Those blocks cannot simply be changed after people have created projects using them
  (see the section below on [stability](#stability)).

#### Non-droppable menus

- The default behavior for menus is that they are non-droppable. This is generally preferable because it helps to
  prevent buggy or confusing behavior. Keep this default unless you have a specific feature or use case in mind that
  requires droppability. Non-droppable menus ensure that the input will only ever be set to one of the values
  provided in the menu.
- Many of the core block menus are non-droppable. They are shown with square corners.

  ![go to front layer](images/extension-design-guidelines/non-droppable-menu.svg)

#### Droppable menus

- Droppable menus can have their value replaced by any reporter block.
- They are shown with rounded ends and a darker fill.
- They are generally used to let you select one of several options displayed as strings.
- The strings in menus are usually localized (except in cases where the items are things like the > and < symbols,
  or single letters like A and B). The internal value used by the block is usually different from the string
  displayed in the menu. For this reason, even if the dropped reporter's value exactly matches a menu item in
  English, it may not work.

Examples of droppable menus that work well, because the valid values are easy to guess and any other value is
handled gracefully:

- **Music "set instrument" and "play drum":** The items are numbered, like "(1) Piano", so a number reporter is an
  obvious thing to drop in. Out-of-range numbers wrap around.
- **Text to Speech "set language" and Translate language input:** These accept a language code such as "es", and
  Translate also accepts a language name written in any language. Anything unrecognized falls back to a default.
- **Makey Makey "when pressed in order":** The value is a string of key names separated by spaces, such as
  "left up right", so a sequence can be built up with the string blocks.
- **micro:bit "display":** The value is a string of 25 ones and zeros, one for each LED.

#### "Any" and "all" options

- For menus that select among several inputs of the same kind, consider adding an "any" item, as in
  `when tilted [any]` or the micro:bit `when [any] button pressed`. With "any", the block responds no matter which
  direction or button you happen to try first.
- For menus that select among several outputs of the same kind, consider adding an "all" item, as in the LEGO WeDo
  motor menu, which offers "motor", "motor A", "motor B" and "all motors".
- Where it makes sense, make "any" or "all" the default value, so that the block works the first time you click it
  without needing to know how the device is set up.
- A reporter that returns a single value usually can't offer "any", because there is no single value to report.

#### Order and length

- Put the simplest and most commonly used item first, and make it the default.
- Use an order that people will recognize without thinking: front, back, left, right; A, B; low to high.
- Keep menus short enough to read at a glance. A handful of items is ideal.
- When a long list is unavoidable (such as languages or musical instruments), order it predictably, either
  alphabetically or by number, so that an item can be found without reading the whole list.
- Once an extension is released, the items in a menu should not be removed or have their internal values changed
  (see [stability](#stability)).

## Block Behavior

### Any input works

Scratch has no concept of a runtime error. Any value can end up in any input, because a reporter block can be dropped
into it: a number where text is expected, text where a number is expected, an empty string, a huge number, a negative
number. Every block should do something reasonable with every value, and should never stop the project or show an
error.

#### Casting

Convert each input to the type the block needs before using it. Use the helpers in `src/util/cast.js`, which follow
the same rules as the core blocks: `Cast.toNumber` turns anything non-numeric into 0, and `Cast.toString` turns
anything into text.

#### Scaling

Design inputs around ranges that are easy to understand, rather than exposing the raw range of a device or service.
We often use 0 to 100. For example, motor power is 0 to 100 rather than the values in the motor protocol, and pen
color is 0 to 100 rather than 0 to 360 degrees of hue. The extension scales the value to whatever the underlying
system needs.

#### Clamping

When a value has a natural minimum and maximum, limit out-of-range inputs to the nearest valid value with
`MathUtil.clamp`, rather than ignoring them. For example, pen size is clamped to between 1 and 1200, music tempo to
between 20 and 500, and motor power to between 0 and 100.

Clamping also protects against extreme values. The "turn motor on for" blocks clamp their duration to 15 seconds, so
that a stack can't be stuck waiting for minutes because of a mistaken input.

#### Wrapping

When the values form a cycle, or are a numbered list of choices, wrap out-of-range inputs around with
`MathUtil.wrapClamp` instead of clamping. For example, pen color wraps from 100 back to 0, so `change pen [color] by
(10)` in a forever loop cycles through the rainbow continuously. The music instrument number wraps too, so that any
number selects some instrument.

#### Protecting droppable menus from errors

A droppable menu can receive any value at all, not just the values of its menu items. Check the value against the
valid values before using it. If it doesn't match, either fall back to a sensible default (Translate falls back to
English) or do nothing (the LEGO EV3 motor blocks ignore a port number that doesn't exist). Be forgiving where you
can, for example by ignoring upper and lower case.

### Scaling output

Reporters should report values in ranges that are easy to understand and to use with other blocks, just like inputs.
We often use 0 to 100, as for video motion, EV3 brightness and WeDo distance. Angles are in degrees. This makes it
easy to plug a reporter directly into a block like "set size to" or "set pitch effect to" and see a result right
away.

Round values where the extra digits are just noise. A tilt angle of 37 is easier to read in a monitor than
37.28461.

### Simple output

A reporter should report a single number or a short piece of text. Don't report structured data, such as a list of
values or an object with several properties. If there are several values to report, make a reporter for each, or one
reporter with a menu to select among them, as in `tilt angle [front]`.

### No output

Sometimes there is nothing to report: the device isn't connected, the sensor isn't plugged in, or the data hasn't
arrived yet. In that case, a reporter should report 0 or an empty string, and a boolean reporter should report
false. A hat block should not start its stack. Never report `undefined`, `null` or `NaN`, which show up as confusing
text in a monitor or a speech bubble.

A command block that can't do its job, for example because the device isn't connected, should simply do nothing.

### String output

- Keep reported text short enough to be useful in a "say" bubble or a monitor.
- Report plain text only, with no markup.
- If a reporter reports one of a fixed set of words, such as a direction or a color name, think about whether the
  words should be localized. Localized words read well in a "say" bubble, but a project that compares the value to
  a word using the "=" block will break when it is used in another language.

### Reporters and monitors

- A reporter block with no inputs gets a checkbox next to it in the blocks menu. Checking it shows a monitor on the
  stage with the current value. This is one of the main ways we provide "visible state", so consider designing
  reporters with no inputs to make it possible. (It can be turned off for a block with `disableMonitor`.)
- Clicking a reporter in the blocks menu shows its current value in a bubble. This should work right away, giving
  immediate feedback, with no other blocks needed.
- A monitor runs its reporter repeatedly, many times per second. Reporters must be fast and have no side effects.
  They should report a value the extension has already stored, rather than sending a request to a device or server
  each time (see [storing state](#storing-state-for-reporters)).

### Timing behavior and yielding

Decide for each command block whether it finishes right away or waits.

- **Blocks that set something finish right away**, such as `set tempo to (60)` or `set pen size to (1)`.
- **Blocks that do something for an amount of time wait until it is done** before the next block runs, such as
  `turn motor [A] for (1) seconds` and `play note (60) for (0.25) beats`. This makes it easy to create a sequence
  just by stacking blocks.
- **Blocks that start something that takes time usually wait until it finishes**, such as `speak (hello)`. A block
  can wait by returning a Promise that resolves when it is done.
- **Blocks that wait on a network request need a timeout**, so that a stack is never stuck forever. Text to Speech
  and Translate give up after 10 seconds.
- **Blocks that send a command to a hardware device wait briefly** (about a tenth of a second in the existing
  extensions) so that the device has time to act, and so that a forever loop doesn't send commands faster than the
  device can receive them.

Whatever the block is waiting for should end when the stop button is clicked (see [reset](#reset)).

## Extension Behavior

### Initialize on load of the extension

An extension should be ready to use as soon as it is added, with no "setup" or "start" block that must be run first.
This is part of making it easy to start: the first block you click should just work.

- When Video Sensing is added, the camera turns on right away.
- When a hardware extension is added, the connection dialog opens right away, so that you can connect to your device
  before trying any blocks.
- Internal settings start at useful default values, such as a tempo of 60 or motor power of 100.

### Reset

#### Handling the stop button

When the stop button is clicked, everything the extension started should stop: motors turn off, sounds and speech
stop, and blocks that are waiting stop waiting. Kids rely on the stop button as the way to make everything stop, and
this is especially important for a robot that is driving off the table. Listen for the runtime's `PROJECT_STOP_ALL`
event to do this.

The stop button stops activity, but it should not disconnect a device, or reset settings like the pen color or the
music instrument.

### Errors

#### Minimize error states

Design the blocks so that there are as few ways as possible for something to go wrong. Accept any input (see
[any input works](#any-input-works)), choose defaults that work without setup, and avoid blocks that only work after
some other block has been run.

#### Fail gracefully

When something does go wrong, the project should keep running.

- Never show an error message or an alert from a block, and never throw an error that stops a stack.
- A command block that can't do its job does nothing. A reporter that can't get its value reports a fallback. If
  the Translate server can't be reached, the translate reporter reports the original text.
- Log a warning to the JavaScript console to help developers, using `src/util/log.js`.
- A lost connection to a hardware device is the one case where we do tell the user, through the connection status
  indicator and dialog that Scratch provides for every hardware extension.

### Rate limiting

> **Production only.** You can skip this section when prototyping (see
> [Prototype or production?](#prototype-or-production)).

A Scratch project can run a block far more often than you might expect. A block inside a forever loop that does not
request a redraw or yield, such as "change variable", can run thousands of times per second. Other blocks that have
visible effects, such as move and turn, run 30 times per second, and many sprites or clones can be running the same
loop at once.

#### Concurrency

Limit how many things can be happening at once. The Music extension plays at most 30 sounds at the same time, and
quietly skips any more than that.

#### Turbo mode

In turbo mode, or inside a custom block set to "run without screen refresh", a block in a loop can run thousands of
times per second. The extension must stay responsive when this happens, and must not pass that rate along to a
device or a server. Skip or combine the extra requests, rather than queueing them up to be sent later.

### Storing state for reporters

Reporters should not fetch their value at the moment they are called. Instead, store and update the state
separately, and have the reporter report the stored value.

- For a hardware device, the device sends sensor data continuously. The extension stores the latest values as they
  arrive, and the reporter blocks and hat blocks read from those stored values.
- For a web API, store the most recent result. The Translate extension remembers the last text it translated, so
  that a translate block inside a forever loop doesn't send the same request over and over.

This keeps reporters fast enough to use in monitors, hat blocks and loops.

### When to use per-sprite state

Some settings belong to each sprite, and others are shared by the whole project.

- **Use per-sprite state when the setting feels like a property of the sprite**, like its size or its costume. The
  pen color and size, the music instrument, and the text to speech voice are per-sprite, so that each sprite can
  draw, play and speak in its own way. When a sprite is cloned, the clone should start with a copy of the sprite's
  state.
- **Use shared state when there is only one of the thing being controlled.** A hardware device, the camera, and the
  music tempo (so that all sprites play in time together) are shared.

Blocks that only make sense for a sprite, like the pen blocks, can be hidden when the stage is selected.

### Stability

> **Production only.** You can skip this section when prototyping (see
> [Prototype or production?](#prototype-or-production)).

Scratch projects are expected to keep working forever. Once an extension is released and people have saved projects
using it, the extension has to keep loading and running those projects in the same way.

#### Fixed set of blocks and menu options

- The blocks and menu items should be the same for everyone, every time the extension is loaded. Don't build the set
  of blocks or menu items from something that can vary, such as the device that happens to be connected or a
  response from a server.
- Take the time to get the set of blocks right before release, because it is very hard to change afterwards.

#### Preserve backward compatibility

- Never remove a block, rename its opcode, rename its arguments, or change the internal values of its menu items.
- Don't change what a block does in a way that would make existing projects behave differently. This includes
  changing a default, a range, or a menu from droppable to non-droppable.
- To retire a block, hide it from the blocks menu with `hideFromPalette` but keep it working, so that existing
  projects still run. The Pen extension does this for its older pen shade and pen hue blocks.
- Changing the wording of a block is possible, as long as its meaning stays the same.

### Content safety

Scratch is used by children as young as eight, and projects are shared publicly with a community of all ages.

#### Outgoing content

This is anything the extension sends out from the user's computer.

- Send as little as possible: only what the feature needs.
- Never send information that could identify the user, such as their username or location.
- Limit the size of what is sent. Text to Speech sends at most 128 characters.
- Be especially careful with the camera and microphone. Video Sensing analyzes the video on the user's computer, and
  no video is ever sent anywhere.

#### Incoming content

This is anything the extension brings in and shows, speaks, or reports to the user.

- All of it must be appropriate for children. Prefer content from a fixed, reviewed set over content that could be
  anything.
- Be very cautious about bringing in text, images or sounds from the open web, or content created by other people.
  An extension should not create a way for users to communicate with each other, or with strangers.
- Remember that whatever a reporter reports can end up on the stage of a shared project.

### Compatibility

> **Production only.** You can skip this section when prototyping (see
> [Prototype or production?](#prototype-or-production)).

#### Officially supported operating systems and browsers

An extension should work everywhere Scratch does. Scratch supports current versions of Chrome, Edge, Firefox and
Safari, on Windows, macOS, ChromeOS, Android tablets and iPads. Don't rely on a feature that only some of these
provide. Remember that tablets have no keyboard or mouse hover. If an extension can't work somewhere (for example,
some hardware can't connect to some operating systems), say so clearly in the extension library.

#### Testing on low-end devices

Many kids use Scratch on older, slower computers, especially Chromebooks in schools. Test there.

- Avoid heavy work on every frame. Video Sensing analyzes the video at the low resolution of the stage, and less
  often than every frame, for this reason.
- Load large resources, such as sounds or machine learning models, only when they are needed, and don't block the
  editor while they load.

### Hardware extension behavior

#### Connect Bluetooth via Scratch Link

Hardware extensions connect to their devices using the `BLE` and `BT` classes in `src/io`, which communicate
through Scratch Link. This gives every hardware extension the same connection dialog, status indicator, and error
handling, so that connecting works the same way for every device.

#### Proxy all input and output with hardware devices

Block functions should not send messages to the device directly. Each hardware extension has a class representing the
device, which sends all commands, receives all sensor data, and stores the device's current state. The block
functions call methods on that class. This gives one place to rate limit, to check that the device is connected, and
to stop everything.

#### Rate limit all input and output

> **Production only.** You can skip this section when prototyping (see
> [Prototype or production?](#prototype-or-production)).

Bluetooth devices can only handle a limited number of messages per second, and sending more can cause delays or a
lost connection. Use the `RateLimiter` in `src/util/rateLimiter.js` for everything sent to the device. Messages over
the limit are dropped, not queued. The LEGO WeDo extension sends at most 20 messages per second, and the LEGO EV3
extension at most 40.

Also notice when data from the device stops arriving. The micro:bit extension treats the connection as lost if it
has heard nothing for a few seconds.

#### Check firmware version

> **Production only.** You can skip this section when prototyping (see
> [Prototype or production?](#prototype-or-production)).

Devices in the world are running many versions of their firmware. Check the version on connection where the device
allows it, and adapt if possible: the LEGO BOOST extension uses a different port mapping for older firmware. If the
extension can't work with the firmware it finds, tell the user how to update it rather than failing mysteriously.

#### Motor block behaviors

Motor blocks should behave consistently across extensions.

- `turn motor on for (1) seconds` waits until the time is up, and then turns the motor off. The time is clamped to
  a maximum of 15 seconds.
- `turn motor on` and `turn motor off` finish right away, and the motor stays on until something turns it off.
- Power is 0 to 100. Setting the power of a motor that is already running changes its speed right away, without
  restarting or extending the time it was told to run for.
- Direction is described in words that don't require knowing how the motor is mounted, like "this way" and "that
  way", plus "reverse".
- A new command to a motor replaces whatever that motor was doing.
- All motors stop when the stop button is clicked.

### Web API communication behavior

> **Production only.** You can skip this section when prototyping (see
> [Prototype or production?](#prototype-or-production)).

#### Proxy all API communication

An extension should not contact a third-party web service directly from the user's browser. Instead, it should talk
to a server run by the people who maintain the extension, which passes requests along to the service. This means
that:

- Secret API keys stay on the server, rather than in code that anyone can read.
- The third-party service doesn't receive requests directly from children's computers.
- The server can filter content in both directions (see [content safety](#content-safety)).
- The server can store common results and enforce limits.
- If the service changes or shuts down, the server can be updated without breaking saved projects.

#### Rate limit all API communication

- Don't send a request when the answer is already known. Translate doesn't send a request for text that is just a
  number, or for the same text it just translated.
- Limit the size of each request, and limit how often requests are sent, no matter how often the block runs (see
  [rate limiting](#rate-limiting)).
- Give every request a timeout.
