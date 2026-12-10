# The Bot Detective

Measure your divergent thinking against other people and machines. Then, can you tell the difference between a person's creative words from a machine? *Can you spot the bot?*

Play it at [ammonsalter.org/thebotdetective](https://ammonsalter.org/thebotdetective/).

The Bot Detective is a classroom activity in two cases, made by Ammon Salter, Warwick Business School ([ammonsalter.org](https://ammonsalter.org)). Case 1, The Case of the Divergent Words, takes about ten minutes and is about words. Case 2, The Case of the Crowdless Future, is about business ideas. Each case is based on a published study. The Bot Detective runs in any web browser, with nothing to install and no account. It opens on a front page where the player chooses a case. The video introduction, opened from the start page of Case 1, covers both cases and plays from the video and caption files beside the front page: `the-bot-detective-video-two-cases.mp4` and `.vtt`.

## Case 1: The Case of the Divergent Words

The case has three parts, laid out as a line on a transit map.

**Your Line.** You name ten words that are as different from each other as you can make them. This is the Divergent Association Task, a creativity test devised by Olson, Nahas, Chmoulevitch, Cropper and Webb (2021).

**On the record.** Your words are scored by the study's method and placed against the 8,572 people who took the published test and against 800 statements written by 16 AI models. You see where you stand, your rarest word, and how people and machines compare: their middle scores, their best lists, and how varied their words are.

**The cases.** Ten lists of words, some from people and some from machines. Each list is hidden in fog; sweep the magnifying glass over it to read the words, then stamp it HUMAN or BOT. At the end you see how many you spotted, how other detectives did, and the words the machines kept reaching for, and you can save a three-page casebook of your game as a PDF.

## Case 2: The Case of the Crowdless Future

**Your idea.** You write a business idea for the circular economy, in two parts, a problem and a solution. This is the challenge set in the study of Boussioux, Lane, Zhang, Jacimovic and Lakhani (2024), which compared the ideas of people with those of GPT-4.

**The cases.** Five ideas wait at five places across London, some written by people, some by machines, and none of them signed. Each is hidden in fog; sweep the magnifying glass over it to read it, score it for novelty and feasibility as the study's judges did, then stamp it HUMAN or BOT.

**The panel's view.** You see the pool the cases come from: 683 ideas, 54 from the people of 2023 and 629 from machines. A map shows how varied each crowd's ideas are and where yours sits among them, and seven judges show how they scored the pool and the ideas you judged.

**The judging.** The seven judges score your own idea on the study's five rows: novelty, feasibility, environmental value, financial value and quality. The panel runs in Claude, on the player's own account, and its scores come back to the game as a short block of text. A player can also close the case without the panel.

**Case closed.** You see how many you spotted, how other detectives did, how your scores compare with the judges', and how far your idea sits from the crowd, and you can save a casebook of your game as a PDF.

## Using it in class

Send students to [ammonsalter.org/thebotdetective](https://ammonsalter.org/thebotdetective/), or download the files and put them on a course page or a web host, keeping the folders as they are: `index.html` (the front page and Case 2), `case1/index.html` (Case 1), `botdetective-shim.js`, the `images` folder, and the video and caption files. Students should open it in a browser: the preview in an email or file app will not run it. Case 2 draws its ideas from the game's database, so it needs an internet connection; if the database cannot be reached, it plays from sets of ideas carried in the page. Its judging panel needs a Claude account; a free one will do.

There is no account and no login. After choosing a case, each player is asked whether to contribute their game or keep it for themselves. If they contribute, their stamps and scores, and in Case 2 their idea and the panel's scores for it, are saved anonymously to improve the game for future players. No personal data is collected. If they keep it for themselves, nothing they type or choose is sent to the game. Contributed ideas are reviewed for AI-generated text, offensive content and personal details before any of them enters the game. At the end of each case the game shows how detectives score, as a spread of scores; no single player's game is shown. When played at ammonsalter.org, the front page and Case 1 also count visits, cases started, cases finished, casebooks saved and video introductions opened with GoatCounter, which sets no cookies; the counter is not loaded when the browser's Do Not Track or Global Privacy Control is on, and copies run anywhere else send nothing. These counts carry nothing a student types. See `SECURITY.md`. If you want to compare a class, ask students to note their score.

## Where the data comes from

### Case 1

**People.** The scores of the 8,572 people come from study 2 of Olson et al. (2021), published on [OSF](https://osf.io/kbeq6/). The people's word lists used in the cases are drawn from 6,682 people in 88 countries who took the published test.

**Machines.** The 800 machine statements were written for The Bot Detective. Each of 16 AI models answered the test 50 times: once as itself, and 49 times in the guise of a different person. The models are Claude Fable 5.2, Fable 5.1, Fable 5, Opus 5.5, Opus 5, Opus 4.8, Opus 4.7, Opus 4.6, Sonnet 5.5, Sonnet 5, Sonnet 4.6, Haiku 5.5 and Haiku 4.5 (Anthropic); Gemini Hydrogen (Google); ChatGPT, GPT-6 (OpenAI); and DeepSeek V4.1 Flash (DeepSeek). Every statement is scored by the study's method.

### Case 2

**The study's ideas.** The challenge, the five rows the ideas are scored on, the 54 ideas from the people of 2023 and the 180 ideas from GPT-4 come from the study of Boussioux, Lane, Zhang, Jacimovic and Lakhani (2024) and its online appendix.

**Today's machines.** The other 449 ideas were written for The Bot Detective by fifteen AI models answering the same challenge: thirteen Claude models (Anthropic), ChatGPT, GPT-6 (OpenAI) and Gemini 4 Hydrogen (Google).

**The judges.** The seven judges are machines in character, each named as a nod to a historical figure. Their scores for the pool come from Claude Sonnet 5.5. The map of ideas uses BERT (Devlin, Chang, Lee and Toutanova, 2018), and the measure of how far an idea sits from the crowd uses the GloVe word vectors.

## Scoring in Case 1

Scoring follows the method of the DAT code by Jay Olson. Each word is cleaned and looked up; the first seven words that can be counted are kept; the score is the average distance in meaning between every pair of those seven words, times 100. Distances come from the GloVe word vectors (Pennington, Socher and Manning, 2014).

To keep the file small, the page carries vectors for 8,535 common words, stored compactly. Checked against the full method on 400 rows of the study's data, scores differ by at most 0.114 points. A word the page does not know is skipped, as the original test does, and the next word counts in its place.

## Credits

Case 1 is based on the Divergent Association Task by Olson, Nahas, Chmoulevitch, Cropper and Webb (PNAS, 2021), [doi.org/10.1073/pnas.2022340118](https://doi.org/10.1073/pnas.2022340118). Take the original at [datcreativity.com](https://www.datcreativity.com/) to add your answers to their research. Word vectors: GloVe (Pennington, Socher and Manning, 2014), Public Domain Dedication and License. Scoring follows the method of the DAT code, copyright 2021 Jay Olson, MIT licence. With thanks to Jay Olson for his support of The Bot Detective.

Case 2 is based on The Crowdless Future? Generative AI and Creative Problem-Solving by Boussioux, Lane, Zhang, Jacimovic and Lakhani (Organization Science, 2024), [doi.org/10.1287/orsc.2023.18430](https://doi.org/10.1287/orsc.2023.18430). With thanks to the authors of the study for sharing their data and for their support of The Bot Detective.

Sherlock Holmes and Dr Watson are Arthur Conan Doyle's characters, and The Bot Detective is inspired by them. Every Holmes line in the game is quoted from Conan Doyle's books, and the book is named under each line. The books are free to read at [Project Gutenberg](https://www.gutenberg.org/).

The Bot Detective was built with Claude Fable 5.2 and Claude Opus 5.5. Its pictures, logo and trailer were made with Gemini 4.

None of the machine statements, the comparison of people with machines, the cases or the design is part of the Divergent Association Task study. None of the ideas from today's machines, the judges, the cases or the design is part of the Crowdless Future study.

## Licence

The Bot Detective, its text, design, pictures, machine word lists and the machine ideas written for it, is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), and its code under [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/). These licences apply to The Bot Detective only. They do not cover the human word lists from the Divergent Association Task study, which remain with their authors; the ideas of the people of 2023 and of GPT-4 from the Crowdless Future study, which remain with their authors; the ideas contributed by players, which remain their authors' and are used in the game with their permission; the DAT scoring code, under its own MIT licence; the GloVe word vectors, which are in the public domain; the Holmes lines, quoted from Arthur Conan Doyle's books, which are out of copyright; or the London Underground line names and colours, which belong to Transport for London. Universities may use it in their own teaching, including fee-paying courses, but not to offer paid services, edtech products or other educational services to other institutions, for example sold per seat or per student, without the author's permission. Others are welcome to contribute additional materials. `LICENSING.md` says which licence covers what, and the full texts are in `LICENSE-CONTENT-CC-BY-NC-SA-4.0.txt` and `LICENSE-SOFTWARE-PolyForm-Noncommercial-1.0.0.txt`.

## Further reading

- Olson, Nahas, Chmoulevitch, Cropper and Webb (2021). Naming unrelated words predicts creativity. *PNAS*. [doi.org/10.1073/pnas.2022340118](https://doi.org/10.1073/pnas.2022340118)
- Bellemare-Pepin and colleagues (2026). Divergent creativity in humans and large language models. *Scientific Reports*. [doi.org/10.1038/s41598-025-25157-3](https://doi.org/10.1038/s41598-025-25157-3)
- Wang, Huang, Shen and Uzzi (2026). A large-scale comparison of divergent creativity in humans and large language models. *Nature Human Behaviour*, 10, 531–540. [doi.org/10.1038/s41562-025-02331-1](https://doi.org/10.1038/s41562-025-02331-1)
- Hubert, Awa and Zabelina (2024). The current state of artificial intelligence generative language models is more creative than humans on divergent thinking tasks. *Scientific Reports*, 14, 3440. [doi.org/10.1038/s41598-024-53303-w](https://doi.org/10.1038/s41598-024-53303-w)
- Boussioux, Lane, Zhang, Jacimovic and Lakhani (2024). The Crowdless Future? Generative AI and creative problem-solving. *Organization Science*, 35(5), 1589–1607. [doi.org/10.1287/orsc.2023.18430](https://doi.org/10.1287/orsc.2023.18430)
- Meincke, Nave and Terwiesch (2025). ChatGPT decreases idea diversity in brainstorming. *Nature Human Behaviour*, 9, 1107–1109. [doi.org/10.1038/s41562-025-02173-x](https://doi.org/10.1038/s41562-025-02173-x)
- Doshi and Hauser (2024). Generative AI enhances individual creativity but reduces the collective diversity of novel content. *Science Advances*, 10(28), eadn5290. [doi.org/10.1126/sciadv.adn5290](https://doi.org/10.1126/sciadv.adn5290)
- Joosten, Bilgram, Hahn and Totzek (2024). Comparing the ideation quality of humans with generative artificial intelligence. *IEEE Engineering Management Review*, 52(2), 153–164. [doi.org/10.1109/EMR.2024.3353338](https://doi.org/10.1109/EMR.2024.3353338)
- Pennington, Socher and Manning (2014). GloVe: Global Vectors for Word Representation. *EMNLP 2014*. [nlp.stanford.edu/projects/glove](https://nlp.stanford.edu/projects/glove/)
