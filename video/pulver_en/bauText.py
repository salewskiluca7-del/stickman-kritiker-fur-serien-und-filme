import json, re, sys
S = """{0}Your protein shake used {3}to be {4}pig food. {5}No {6}joke.
{7}It all starts with a {11}cow. {12}And {14}cheese.
{15}At the dairy, the milk goes into a {22}giant {24}vat. {25}Then they add an {28}enzyme called {30}rennet.
{31}The milk sets like {36}pudding. {37}Then it gets cut into small {42}pieces, {44}and what's left is a {48}yellow {49}liquid. {50}That is {52}whey.
{53}The pieces become {57}cheese. {58}And the {60}whey? {61}For a long time, nobody wanted it. {66}It went to the {70}pigs. Or {71}straight into the {75}river.
{76}But there's {79}protein in there! {81}Sadly, {83}less than one {86}percent. {87}Almost all the rest is {91}water.
{92}So they push the whey through filters {99}with {100}tiny {101}holes. {102}Water and sugar {105}fit through. {107}The protein is {110}too {111}big, and gets stuck.
{115}Now you have a {119}thick {120}protein soup. {121}But you {123}can't boil it down. {125}Or the protein turns {129}solid, {130}like a fried {132}egg.
{133}The trick is a {137}tower, {138}as tall as a house. {143}At the top, the soup is sprayed in as a fine {149}mist. {151}Inside, the air is up to {155}two hundred degrees {157}Celsius.
{159}The water {161}evaporates in seconds. {164}And out comes {167}powder!
{169}For a single {172}kilo, {173}you need over a {176}hundred liters of {178}whey.
{179}Then they add {181}cocoa, {182}vanilla, and {184}sweetener. {186}Into the tub, muscle {190}man on top, {192}done.
{193}And so, yesterday's waste {200}often costs {202}more than the {205}cheese.
{206}Bad luck for the {208}pigs."""
rein = re.sub(r'\{\d+\}', '', S); open('text.txt', 'w').write(rein); open('anzeige.txt', 'w').write(rein)
M = {int(m[1]): i for i, w in enumerate(S.split()) if (m := re.match(r'\{(\d+)\}', w))}
M[210] = M[208]
if len(sys.argv) > 1:   # deutsche Wortnummern -> englische Zeiten
    W = json.load(open('woerter.json')); D = open('../pulver/anzeige.txt').read().split(); k = sorted(M); Z = []
    for i in range(len(D)):
        if i in M: Z.append([D[i], *W[M[i]][1:]]); continue
        a = max(x for x in k if x < i); b = min(x for x in k if x > i); f = (i - a) / (b - a); t = W[M[a]][1] * (1 - f) + W[M[b]][1] * f; Z.append([D[i], round(t, 3), round(t + .2, 3)])
    json.dump(Z, open('zeit.json', 'w'))
print(len(rein.split()), len(M))
