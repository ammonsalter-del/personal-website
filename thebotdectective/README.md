# The Bot Detective

Measure your divergent thinking against other people and machines. Then, can you tell the difference between a person's creative words from a machine? *Can you spot the bot?*

Play it at [ammonsalter.org/thebotdetective](https://ammonsalter.org/thebotdetective/).

The Bot Detective is a short classroom activity, about ten minutes, made by Ammon Salter, Warwick Business School ([ammonsalter.org](https://ammonsalter.org)). It runs in any web browser from a single file, `index.html`, with nothing to install and no internet connection needed. The video introduction on the start page plays from the video and caption files beside it: `the-bot-detective-video.mp4` and `.vtt`, and the audio-described version, `the-bot-detective-video-described.mp4` and `.vtt`.

## How it works

The activity has three parts, laid out as a line on a transit map.

**Your Line.** You name ten words that are as different from each other as you can make them. This is the Divergent Association Task, a creativity test devised by Olson, Nahas, Chmoulevitch, Cropper and Webb (2021).

**On the record.** Your words are scored by the study's method and placed against the 8,572 people who took the published test and against 800 statements written by 16 AI models. You see where you stand, your rarest word, and how people and machines compare: their middle scores, their best lists, and how varied their words are.

**The cases.** Ten lists of words, some from people and some from machines. Each list is hidden in fog; sweep the magnifying glass over it to read the words, then stamp it HUMAN or BOT. At the end you see how many you spotted and the words the machines kept reaching for, and you can save a three-page casebook of your game as a PDF.

## Using it in class

Download `index.html` and open it in a browser, or put it on a course page or a web host. Keep the four video and caption files in the same folder if you want the video introduction. Students should open it in a browser: the preview in an email or file app will not run it.

Nothing a student types leaves the page, and scores are not collected. There is no account and no server. When played at ammonsalter.org, the page counts visits, games started, games finished, casebooks saved and video introductions opened with GoatCounter, which sets no cookies; the counter is not loaded when the browser's Do Not Track or Global Privacy Control is on, and copies run anywhere else send nothing. These counts carry nothing a student types. See `SECURITY.md`. If you want to compare a class, ask students to note their score.

## Where the data comes from

**People.** The scores of the 8,572 people come from study 2 of Olson et al. (2021), published on [OSF](https://osf.io/kbeq6/). The people's word lists used in the cases are drawn from 6,682 people in 88 countries who took the published test.

**Machines.** The 800 machine statements were written for The Bot Detective. Each of 16 AI models answered the test 50 times: once as itself, and 49 times in the guise of a different person. The models are Claude Fable 5.2, Fable 5.1, Fable 5, Opus 5.5, Opus 5, Opus 4.8, Opus 4.7, Opus 4.6, Sonnet 5.5, Sonnet 5, Sonnet 4.6, Haiku 5.5 and Haiku 4.5 (Anthropic); Gemini Hydrogen (Google); ChatGPT, GPT-6 (OpenAI); and DeepSeek V4.1 Flash (DeepSeek). Every statement is scored by the study's method.

## Scoring

Scoring follows the method of the DAT code by Jay Olson. Each word is cleaned and looked up; the first seven words that can be counted are kept; the score is the average distance in meaning between every pair of those seven words, times 100. Distances come from the GloVe word vectors (Pennington, Socher and Manning, 2014).

To keep the file small, the page carries vectors for 8,535 common words, stored compactly. Checked against the full method on 400 rows of the study's data, scores differ by at most 0.114 points. A word the page does not know is skipped, as the original test does, and the next word counts in its place.

## Credits

Based on the Divergent Association Task by Olson, Nahas, Chmoulevitch, Cropper and Webb (PNAS, 2021), [doi.org/10.1073/pnas.2022340118](https://doi.org/10.1073/pnas.2022340118). Take the original at [datcreativity.com](https://www.datcreativity.com/) to add your answers to their research. Word vectors: GloVe (Pennington, Socher and Manning, 2014), Public Domain Dedication and License. Scoring follows the method of the DAT code, copyright 2021 Jay Olson, MIT licence. With thanks to Jay Olson for his support of The Bot Detective.

Sherlock Holmes and Dr Watson are Arthur Conan Doyle's characters, and The Bot Detective is inspired by them. Every Holmes line in the game is quoted from Conan Doyle's books, and the book is named under each line. The books are free to read at [Project Gutenberg](https://www.gutenberg.org/).

The Bot Detective was built with Claude Fable 5.2 and Claude Opus 5.5. Its pictures, logo and trailer were made with Gemini 4.

None of the machine statements, the comparison of people with machines, the cases or the design is part of the original study.

## Licence

The Bot Detective, its text, design, pictures and machine word lists, is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), and its code under [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/). These licences apply to The Bot Detective only. They do not cover the human word lists from the Divergent Association Task study, which remain with their authors; the DAT scoring code, under its own MIT licence; the GloVe word vectors, which are in the public domain; the Holmes lines, quoted from Arthur Conan Doyle's books, which are out of copyright; or the London Underground line names and colours, which belong to Transport for London. Universities may use it in their own teaching, including fee-paying courses, but not to offer paid services, edtech products or other educational services to other institutions, for example sold per seat or per student, without the author's permission. Others are welcome to contribute additional materials. `LICENSING.md` says which licence covers what, and the full texts are in `LICENSE-CONTENT-CC-BY-NC-SA-4.0.txt` and `LICENSE-SOFTWARE-PolyForm-Noncommercial-1.0.0.txt`.

## Further reading

- Olson, Nahas, Chmoulevitch, Cropper and Webb (2021). Naming unrelated words predicts creativity. *PNAS*. [doi.org/10.1073/pnas.2022340118](https://doi.org/10.1073/pnas.2022340118)
- Bellemare-Pepin and colleagues (2026). Divergent creativity in humans and large language models. *Scientific Reports*. [doi.org/10.1038/s41598-025-25157-3](https://doi.org/10.1038/s41598-025-25157-3)
- Wang, Huang, Shen and Uzzi (2026). A large-scale comparison of divergent creativity in humans and large language models. *Nature Human Behaviour*, 10, 531–540. [doi.org/10.1038/s41562-025-02331-1](https://doi.org/10.1038/s41562-025-02331-1)
- Hubert, Awa and Zabelina (2024). The current state of artificial intelligence generative language models is more creative than humans on divergent thinking tasks. *Scientific Reports*, 14, 3440. [doi.org/10.1038/s41598-024-53303-w](https://doi.org/10.1038/s41598-024-53303-w)
- Pennington, Socher and Manning (2014). GloVe: Global Vectors for Word Representation. *EMNLP 2014*. [nlp.stanford.edu/projects/glove](https://nlp.stanford.edu/projects/glove/)
