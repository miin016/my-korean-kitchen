# My Korean Kitchen

한국어를 처음 배우는 외국인이 음식과 식당 표현을 배우는 웹앱입니다. 한 번에 짧은 문장 2~3개만 배웁니다.

**앱 주소: https://miin016.github.io/my-korean-kitchen/**

`main` 브랜치에 올리면 1~2분 뒤 이 주소에 자동으로 반영됩니다.

## 초급 과정

| 레슨 | 주제 | 문장 |
|---|---|---|
| 01 | Ordering Food | 김치 주세요. / 물 주세요. / 맛있어요. |
| 02 | Talking About Food | 배고파요. / 매워요. / 김치를 좋아해요. |
| 03 | At the Restaurant | 이거 주세요. / 얼마예요? / 잘 먹었습니다. |
| 04 | At the Market | 딸기 있어요? / 사과 두 개 주세요. / 싸요. |
| 05 | Eating Together | 떡국을 먹어요. / 같이 먹어요. / 배불러요. |

## 실행 방법

1. [Node.js](https://nodejs.org) 22 이상이 필요합니다.
2. 이 폴더에서 터미널을 열고 처음 한 번만 `npm install` 을 실행합니다.
3. `npm run dev` 를 실행합니다.
4. 터미널에 나온 주소(보통 `http://localhost:5173`)를 **Chrome 또는 Edge** 로 엽니다.
5. 끝낼 때는 터미널에서 `Ctrl + C` 를 누릅니다.

인터넷에 올릴 파일을 만들 때는 `npm run build` 를 실행합니다. 결과는 `dist` 폴더에 생깁니다.

## 새 레슨 추가하기

1. `src/data/lessons/lesson05.ts` 를 복사해 `lesson06.ts` 를 만듭니다.
2. `lesson05` 라는 이름을 `lesson06` 으로, `lessonId` 를 `'06'` 으로 바꾸고 문장·로마자·영어·단어를 고칩니다.
3. 사진을 `src/assets/images` 에 넣고, 파일 위쪽 import 줄의 사진 이름을 바꿉니다.
4. `src/data/lessons/index.ts` 에 lesson06 을 추가합니다.

퀴즈는 문장에서 자동으로 만들어지고, 레슨 고르기 화면과 "다음 레슨" 버튼에도 자동으로 나옵니다.

## 파일 구성

| 위치 | 역할 |
|---|---|
| `src/data/types.ts` | 레슨·문장·단어 데이터의 모양 |
| `src/data/lessons/lesson01.ts` ~ `lesson05.ts` | 레슨별 문장, 로마자, 영어, 단어 |
| `src/data/lessons/index.ts` | 레슨 목록 |
| `src/screens/` | 화면(메인, 레슨 고르기, 학습, 복습, 퀴즈, 완료) |
| `src/components/` | 여러 화면에서 함께 쓰는 버튼과 상자 |
| `src/hooks/useSpeech.ts` | 한국어 음성 듣기 |
| `src/hooks/useRecorder.ts` | 마이크 녹음과 다시 듣기 |
| `src/hooks/useScreen.ts` | 화면 이동과 '뒤로' 버튼 |
| `src/quiz/createQuiz.ts` | 문장으로 퀴즈 만들기 |
| `src/index.css` | 색상과 글꼴 |

## 알아 둘 점

- 녹음은 `https` 주소나 `localhost` 에서만 됩니다. 녹음한 소리는 브라우저 밖으로 나가지 않고, 다음 문장으로 넘어가면 지워집니다.
- 한국어 음성은 기기에 들어 있는 음성을 씁니다. 없으면 화면에 안내가 나옵니다.

## 사진 출처

모두 위키미디어 공용의 CC0 또는 퍼블릭 도메인(자유 이용) 사진입니다.

- `hero.jpg`: [Bibimbap with kkakdugi](https://commons.wikimedia.org/wiki/File:Bibimbap_with_kkakdugi.jpg)
- `kimchi.jpg`: [Kimchi - Massachusetts](https://commons.wikimedia.org/wiki/File:Kimchi_-_Massachusetts.jpg)
- `water.jpg`: [Glass of Water](https://commons.wikimedia.org/wiki/File:Glass_of_Water_(50838445027).jpg)
- `delicious.jpg`: [Bibimbap 4](https://commons.wikimedia.org/wiki/File:Bibimbap_4.jpg)
- `empty-bowl.jpg`: [Bowl and Chopsticks (Unsplash)](https://commons.wikimedia.org/wiki/File:Bowl_and_Chopsticks_%28Unsplash%29.jpg)
- `chili.jpg`: [Korean chillies](https://commons.wikimedia.org/wiki/File:Korean_chillies.jpg)
- `kimchi-tub.jpg`: [Kimchi IMG 2931](https://commons.wikimedia.org/wiki/File:Kimchi_IMG_2931.jpg)
- `gimbap.jpg`: [Gimbap (pixabay)](https://commons.wikimedia.org/wiki/File:Gimbap_%28pixabay%29.jpg)
- `pancakes.jpg`: [Korean pancakes and pan-fried foods at Gwangjang Market](https://commons.wikimedia.org/wiki/File:Korean_pancakes_and_pan-fried_foods_at_Gwangjang_Market.jpg)
- `finished-meal.jpg`: [Finished tomato soup](https://commons.wikimedia.org/wiki/File:Finished_tomato_soup.jpg)
- `strawberry.jpg`: [Strawberries-1239306](https://commons.wikimedia.org/wiki/File:Strawberries-1239306.jpg)
- `apple.jpg`: [Apples (Braeburn) - Harbourside Market, Wellington, New Zealand - DSC09808](https://commons.wikimedia.org/wiki/File:Apples_%28Braeburn%29_-_Harbourside_Market%2C_Wellington%2C_New_Zealand_-_DSC09808.jpg)
- `market.jpg`: [Banchan in a traditional market](https://commons.wikimedia.org/wiki/File:Banchan_in_a_traditional_market.jpg)
- `tteokguk.jpg`: [Tteokguk](https://commons.wikimedia.org/wiki/File:Tteokguk.jpg)
- `shared-table.jpg`: [Samgyeopsal table](https://commons.wikimedia.org/wiki/File:Samgyeopsal_table.jpg)
- `full-table.jpg`: [Banchan 2](https://commons.wikimedia.org/wiki/File:Banchan_2.jpg)
