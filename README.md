# Mobile Application Development Assignment

## 1. List Performance: ScrollView vs FlatList

For this task, I created a list containing 1,000 items using both ScrollView and FlatList. I added buttons so I could switch between the two and see how they worked.

When I tested them on my device, I didn't notice much difference in how they scrolled. Both of them worked quite smoothly, and I didn't experience any major lag.

However, I found out that they don't work in exactly the same way. ScrollView loads all the items at once, while FlatList loads the items as they are needed. Because of this, FlatList is usually a better choice when working with larger lists.

## 2. Flexbox Layout Challenge

For this task, I tried to recreate the layout in the screenshot provided. It had a header at the top, a main section in the middle and a footer at the bottom.

I used Flexbox to arrange the different sections. I also used ScrollView for the main section so that the content could scroll while the header and footer stayed in place.

One thing I noticed was that `flex: 1` helped the layout fit properly on the screen because it allowed the main section to use the remaining space between the header and footer.

## 3. Platform-Specific Styling

For this task, I worked on making a card have different shadow styles depending on whether the app is running on Android or iOS.

I used `Platform.select()` to apply the different styles. For Android, I used `elevation`, while for iOS, I used `shadowColor`, `shadowOffset`, `shadowOpacity` and `shadowRadius`.

I tested it on my Android device, and the Android shadow worked. I couldn't test the iOS version because I don't have access to an iOS device or simulator, but I added the iOS styling to the code.

## 4. Design Token System

For this task, I created a file called `theme.ts` to keep some of the common styling values in one place. I included things like colours, spacing, font sizes and border radius.

I then updated three components — Button, Card and Badge — to use the values from the theme file instead of putting all the styling values directly inside each component.

I found this useful because it means I can change a common value in one place without having to go through all the components. It also makes it easier to keep the same colours and spacing throughout the app.

