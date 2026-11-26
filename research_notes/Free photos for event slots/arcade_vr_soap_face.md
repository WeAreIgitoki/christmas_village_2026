# Free stock photos: video games / VR, pop-a-shot, soap football, face painting

Method: I searched Pexels and Unsplash (web search plus fetching their search pages), the Openverse API (`license=cc0,pdm`) and Wikimedia Commons. I checked every candidate below as a 300px thumbnail in a scratch folder outside the project. For each direct URL, `curl -sI` on the `?w=1600` URL returned `Content-Type: image/jpeg`. I read the original resolution from the first 128 KB of the original file (a range request). All picks are on Pexels. Openverse had almost nothing useful for CC0/PD: one CC0 WordPress Photo Directory image of arcade basketball machines, and nothing for VR, gaming kids or soap football. Commons "soap football" returned only unrelated files. Unsplash's free results had no Black or African child with VR or a controller. One Unsplash "boy plays basketball arcade" photo is Unsplash+ (premium), so I excluded it.

Direct URL pattern for every pick (Pexels CDN, resizable): `https://images.pexels.com/photos/{ID}/pexels-photo-{ID}.jpeg?auto=compress&cs=tinysrgb&w=1600`. Remove the query string to get the full original.

Photographer names marked (slug) come from the Pexels download-filename slug and were not confirmed on the photo page. Names marked (verified) were read on the photo page.

## License basis (applies to all picks)

### Takeaway
Every pick is under the Pexels License. It allows commercial use, attribution is optional, and it bans showing identifiable people in a bad light or implying they endorse a product. It says nothing about model releases.

### Cited Findings
- "All photos and videos on Pexels are free to use." Commercial uses such as ads, websites and print are allowed. Attribution is optional. — [Pexels License](https://www.pexels.com/license/)
- Not allowed: showing identifiable people "in a bad light or in a way that is offensive"; implying "endorsement of your product by people or brands"; selling unaltered copies; redistributing on stock platforms; use in a trademark. — [Pexels License](https://www.pexels.com/license/)
- Individual photo pages show the license as "Free", linked to the license page (checked on 14160610 and 15654304). — [Pexels 14160610](https://www.pexels.com/photo/man-with-boy-with-painted-face-at-festival-14160610/), [Pexels 15654304](https://www.pexels.com/photo/child-using-a-virtual-reality-simulator-15654304/)

### Inferences
- An event promo page counts as normal marketing use. The risk point is implied endorsement: don't caption a child as attending "our" event or present them as a real guest. Use the photos only as illustrations of the activity.
- None of these photos has a documented model release (Pexels does not publish them). This matters most for the real-world festival shots (Accra, Ibadan) and less for staged studio shoots (MART PRODUCTION, Ketut Subiyanto).

### Gaps
- I could not confirm model-release status for any photo. I did not check per-photo license pages except 14160610 and 15654304; the others rely on Pexels' site-wide license.

## Slot 1: Video games (child with controller or VR headset)

### Takeaway
There are good options with African or Black children: a Ghanaian boy lifting a VR headset against blue sky, a curly-haired girl in a VR headset on yellow, and Black siblings with gamepads. All three are bright, and two are already portrait.

### Cited Findings
1. **Pexels 15654304, "Child using a virtual reality simulator"** (best fit for Africa). By David Camera (verified), Accra, Ghana. 2726x2993 (near-square). A young African boy, shirtless, raising a VR headset to his eyes against a clean bright-blue sky. Crops easily to 3:4 with him centered. — Page: [pexels.com/photo/...-15654304](https://www.pexels.com/photo/child-using-a-virtual-reality-simulator-15654304/) — Direct: https://images.pexels.com/photos/15654304/pexels-photo-15654304.jpeg?auto=compress&cs=tinysrgb&w=1600 (image/jpeg OK)
2. **Pexels 8471923, "A girl playing in a virtual reality on yellow background"**. By MART PRODUCTION (slug). 4000x6000, portrait. A curly-haired girl (appears mixed-race or Black) in a plaid pinafore, wearing a VR headset and holding up a controller, on a plain yellow backdrop. Already portrait and full-body, so a 3:4 crop is easy. — Page: [pexels.com/photo/...-8471923](https://www.pexels.com/photo/a-girl-playing-in-a-virtual-reality-on-yellow-background-8471923/) — Direct: https://images.pexels.com/photos/8471923/pexels-photo-8471923.jpeg?auto=compress&cs=tinysrgb&w=1600 (image/jpeg OK)
   - Alternate from the same shoot: Pexels 8471949, "A cute girl wearing a VR headset" (4000x6000, portrait). The same girl, smiling at the camera with the headset pushed up on her head. — [page](https://www.pexels.com/photo/a-cute-girl-wearing-a-vr-headset-8471949/) — https://images.pexels.com/photos/8471949/pexels-photo-8471949.jpeg?auto=compress&cs=tinysrgb&w=1600 (OK)
3. **Pexels 4544915, "Happy ethnic kids playing on game console in living room"**. By Ketut Subiyanto (slug). 5020x4000, landscape. Two smiling Black children with big curly hair, each holding a white gamepad, in a bright white room. A 3:4 crop centered on one child works; framing both is tight. — Page: [pexels.com/photo/...-4544915](https://www.pexels.com/photo/happy-ethnic-kids-playing-on-game-console-in-living-room-4544915/) — Direct: https://images.pexels.com/photos/4544915/pexels-photo-4544915.jpeg?auto=compress&cs=tinysrgb&w=1600 (OK)
   - Alternates in the same series: 4544799 ("Cheerful black children playing with game pads in room", [page](https://www.pexels.com/photo/cheerful-black-children-playing-with-game-pads-in-room-4544799/)) and 4544898 ([page](https://www.pexels.com/photo/positive-black-children-using-joystick-during-free-time-4544898/)).
   - Portrait alternate: Pexels 16478654, "Child holding controller", by gwebe-kaunda (slug). 3456x5184. A Black child in a beanie and warm jacket holding a gamepad and looking up. The mood is moodier and darker than the others. — [page](https://www.pexels.com/photo/child-holding-controller-16478654/) — https://images.pexels.com/photos/16478654/pexels-photo-16478654.jpeg?auto=compress&cs=tinysrgb&w=1600 (OK)

### Inferences
- Use 15654304 for an African setting and sunlight, or 8471923 for a clean, colourful VR look. Both read as "fun tech" more than "sitting on a couch".

### Gaps
- I found no free photo of an African child with a VR headset and controllers together, outdoors at an event.

## Slot 2: Pop-a-shot (arcade basketball machine)

### Takeaway
Free pop-a-shot photos exist, but none I found shows a child. The usable shots show the machines themselves (neon hoops, balls in the ramp) or teens and young adults playing.

### Cited Findings
1. **Pexels 1293265, "Closeup photo of basketball arcade"**. By Element5 Digital (slug "element5"). 5908x3944, landscape. Three side-by-side arcade hoops glowing in blue and pink neon, with no people. A 3:4 crop on the center hoop works well because the backboard is centered. — Page: [pexels.com/photo/...-1293265](https://www.pexels.com/photo/closeup-photo-of-basketball-arcade-1293265/) — Direct: https://images.pexels.com/photos/1293265/pexels-photo-1293265.jpeg?auto=compress&cs=tinysrgb&w=1600 (OK)
2. **Pexels 13179883, "Basketballs in basketball arcade"**. By Engin Akyurt (slug "enginakyurt"). 8944x6708, landscape, very high resolution. A row of orange basketballs in the machine's ball return, with the netted cage and hoop above, in dark teal light. Easy to crop to portrait. The mood is darker. — Page: [pexels.com/photo/...-13179883](https://www.pexels.com/photo/basketballs-in-basketball-arcade-13179883/) — Direct: https://images.pexels.com/photos/13179883/pexels-photo-13179883.jpeg?auto=compress&cs=tinysrgb&w=1600 (OK)
3. **Pexels 5780772, "Men holding basketballs doing a fist bump"**. By cottonbro studio (slug "cottonbro"). 3656x5484, portrait. Two teenagers holding basketballs and fist-bumping in front of a row of red arcade basketball machines. It is already portrait and shows people with the machine. — Page: [pexels.com/photo/...-5780772](https://www.pexels.com/photo/men-holding-basketballs-doing-a-fist-bump-5780772/) — Direct: https://images.pexels.com/photos/5780772/pexels-photo-5780772.jpeg?auto=compress&cs=tinysrgb&w=1600 (OK)
   - Alternate: Pexels 5780773 (5032x3355, landscape). A young woman holding a ball with neon arcade machines behind. — [page](https://www.pexels.com/photo/friends-playing-basketball-in-an-amusement-center-5780773/)
- The only "boy plays basketball arcade game" photo I found on Unsplash is Unsplash+ (premium), not free. — [Unsplash search](https://unsplash.com/de/s/fotos/arkaden)
- CC0 option, not fully checked: the WordPress Photo Directory has "a row of arcade basketball game machines with vivid purple…" by Midhun P, CC0, 1912x2048. — [wordpress.org/photos/photo/425672b09c](https://wordpress.org/photos/photo/425672b09c/); file https://pd.w.org/2024/11/425672b09c1464ca4.03666499-1912x2048.jpeg (listed CC0 by the [Openverse API](https://api.openverse.org/v1/images/?q=basketball+arcade&license=cc0,pdm); I did not HEAD-check it or view it)

### Inferences
- 1293265 is the brightest and most "fun fair" option and crops cleanly. The machine-only shots avoid the problem of showing adults rather than kids.

### Gaps
- I found no free photo of a child (African or otherwise) playing pop-a-shot.

## Slot 3: Soap football ("soap soccer", inflatable soapy pitch)

### Takeaway
I found no free CC0, PD, Unsplash or Pexels photo of real soap football or an inflatable soapy pitch. The closest alternatives are kids splashing a football on a waterlogged pitch, a boy playing football in the rain, and kids inside an inflatable ball at an outdoor event.

### Cited Findings
- Pexels "bubble soccer" search: no soap football, inflatable pitch or slip-and-slide photos. Results were soap bubbles and zorb balls. — [Pexels search](https://www.pexels.com/search/bubble%20soccer/)
- Wikimedia Commons "soap football": no relevant results. — [Commons MediaSearch](https://commons.wikimedia.org/w/index.php?search=soap+football&title=Special:MediaSearch&type=image)
- Openverse "soap football" (CC0/PD): only USDA farmers-market photos, nothing relevant. — [Openverse API](https://api.openverse.org/v1/images/?q=soap+football&license=cc0,pdm)

Closest alternatives (all Pexels License):
1. **Pexels 36102641, "Boys playing soccer in a wet field outdoors"** (best substitute). By andromeda99 (slug). 5184x3456, landscape. Two dark-skinned boys kicking a blue ball on a soaked green field with a big splash of water, in bright daylight. It conveys the wet, slippery fun well. A 3:4 crop can center either boy and the splash. — Page: [pexels.com/photo/...-36102641](https://www.pexels.com/photo/boys-playing-soccer-in-a-wet-field-outdoors-36102641/) — Direct: https://images.pexels.com/photos/36102641/pexels-photo-36102641.jpeg?auto=compress&cs=tinysrgb&w=1600 (OK)
2. **Pexels 13837363, "A boy in a gray shirt playing soccer while raining"**. By camilo-raw (slug). 3264x4928, portrait. A soaked boy mid-kick on a rainy pitch, shot through netting. It is already portrait, but the tones are muted grey and green. — Page: [pexels.com/photo/...-13837363](https://www.pexels.com/photo/a-boy-in-a-gray-shirt-playing-soccer-while-raining-13837363/) — Direct: https://images.pexels.com/photos/13837363/pexels-photo-13837363.jpeg?auto=compress&cs=tinysrgb&w=1600 (OK)
3. **Pexels 31874019, "Children playing inside inflatable zorb ball outdoors"**. By helen1 (slug). 6509x4339, landscape. Looking into a colourful yellow and teal inflatable ball with two children inside, at a public event. It shows "inflatable fun" rather than football. — Page: [pexels.com/photo/...-31874019](https://www.pexels.com/photo/children-playing-inside-inflatable-zorb-ball-outdoors-31874019/) — Direct: https://images.pexels.com/photos/31874019/pexels-photo-31874019.jpeg?auto=compress&cs=tinysrgb&w=1600 (OK)

### Inferences
- 36102641 is the strongest stand-in: water, a football, joyful kids, and skin tones that suit a Rwandan audience. For literal accuracy, the organisers' own photo of the soap pitch (once it is set up) would beat any stock image.

### Gaps
- I found no free photo of an actual soap football or inflatable soapy pitch. Paid stock (Adobe, iStock) has some, which is outside scope.

## Slot 4: Face painting (child getting face painted)

### Takeaway
Strong African options exist on Pexels: a face painter at work on a boy at an Accra street festival, a Nigerian girl with a painted face at a festival with inflatables behind, and a smiling Ghanaian-style festival portrait. All are portrait or near-portrait.

### Cited Findings
1. **Pexels 14160610, "Man with boy with painted face at festival"** (only African shot showing the act of painting). By Michael Quaynor (verified), Accra, Ghana. 3648x5472, portrait. A face painter in a red vest holds a brush while a boy in a green shirt, with a painted face, stands beside him on a busy festival street. Both people are slightly off-center (painter left, child right), so a 3:4 crop has to choose: the child (tighter) or both. — Page: [pexels.com/photo/...-14160610](https://www.pexels.com/photo/man-with-boy-with-painted-face-at-festival-14160610/) — Direct: https://images.pexels.com/photos/14160610/pexels-photo-14160610.jpeg?auto=compress&cs=tinysrgb&w=1600 (OK)
2. **Pexels 14907869, "Face painting"**. By David Iloba (slug), Ibadan, Nigeria. 4134x5168, portrait. A girl with cornrows and a pink heart-and-dots design painted around her eye, looking over her shoulder, with colourful bouncy inflatables blurred behind her. Very festive and already close to 4:5. — Page: [pexels.com/photo/face-painting-14907869](https://www.pexels.com/photo/face-painting-14907869/) — Direct: https://images.pexels.com/photos/14907869/pexels-photo-14907869.jpeg?auto=compress&cs=tinysrgb&w=1600 (OK)
3. **Pexels 13991309, "Smiling girl with braided hair and painted face"**. By KingCyrus Studios (slug "kingcyrusstudios"). 3648x4560, portrait (4:5). A beaming girl with beaded braids and white dot face paint, in a blue T-shirt, at a crowded colourful outdoor festival. Centered and bright, so a 3:4 crop is easy. — Page: [pexels.com/photo/...-13991309](https://www.pexels.com/photo/smiling-girl-with-braided-hair-and-painted-face-13991309/) — Direct: https://images.pexels.com/photos/13991309/pexels-photo-13991309.jpeg?auto=compress&cs=tinysrgb&w=1600 (OK)
   - Near-duplicate from the same shoot: 13991311 ([page](https://www.pexels.com/photo/girl-with-painted-face-13991311/)).
   - Non-African alternate that shows the act of painting: Pexels 13693793, "Little girl smiling and person painting on her face", by gabriel-frank (slug). 4000x6000, portrait. A close-up of a hand painting colourful dots on a smiling girl's cheek. — [page](https://www.pexels.com/photo/little-girl-smiling-and-person-painting-on-her-face-13693793/) — https://images.pexels.com/photos/13693793/pexels-photo-13693793.jpeg?auto=compress&cs=tinysrgb&w=1600 (OK)
- Unsplash option, not fully checked: "Boy makes a funny face with painted cheeks" by proudlyswazi (Eswatini), Unsplash License (free, not Unsplash+). It shows a Black boy pulling a face at an outdoor party. — [unsplash.com/photos/LeXw6_ahYps](https://unsplash.com/photos/LeXw6_ahYps); https://images.unsplash.com/photo-1746124954977-93f65e2e3337?w=1600 (thumbnail fetched OK; resolution not checked)

### Inferences
- If the slot needs a child getting painted, 14160610 is the only African option that shows a painter. For the most joyful centered portrait, 13991309 or 14907869 are better.

### Gaps
- I did not verify original resolution for the Unsplash option. I found no free close-up of a brush on an African child's face.
