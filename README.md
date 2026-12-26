# 2027 신년운세 테스트

Next.js App Router, TypeScript, Tailwind CSS로 구현한 한국어 정적 웹사이트입니다. 띠는 선택 사항이며 결과 카드에만 표시됩니다. 채점은 브라우저에서 수행하고, 테스트 도중에만 현재 탭의 `sessionStorage`에 진행 상태를 보관합니다. 서버, DB, 로그인, 외부 API가 필요하지 않습니다.

## 로컬 실행

Node.js 20.9 이상과 npm을 사용합니다.

```sh
npm ci
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인합니다. 기본 주소를 바꾸려면 프로젝트 루트의 `.env.local`에 `NEXT_PUBLIC_SITE_URL=https://your-project.pages.dev`처럼 실제 사이트 주소를 지정합니다.

## 빌드와 검증

```sh
npm test
npm run balance
npm run build
npx tsc --noEmit
```

- `npm test`는 점수 합산, 동점 규칙과 잘못된 입력 처리를 검사합니다.
- `npm run balance`는 `scripts/balance.ts`에서 실제 `scoreTest`로 4¹²개 조합을 전수 검사합니다. 분포가 10~15% 범위를 벗어나면 종료 코드 1을 반환합니다.
- `npm run build`는 `out/`에 정적 파일을 생성합니다. `out/r/{slug}/index.html` 8개와 `404.html`, `sitemap.xml`, `robots.txt`를 포함합니다. 미리보기에는 HTTP 서버를 사용하세요. Python이 설치되어 있다면 `python -m http.server 3000 --directory out`으로 실행할 수 있습니다.

## Cloudflare Pages

| 설정 | 값 |
| --- | --- |
| 빌드 명령 | `npm run build` |
| 출력 디렉터리 | `out` |
| 환경 변수 | `NODE_VERSION=20` |
| 공개 주소 | `NEXT_PUBLIC_SITE_URL=https://your-project.pages.dev` |

`NEXT_PUBLIC_SITE_URL`에 프로토콜을 포함한 실제 배포 주소를 설정한 뒤 빌드하세요. 미설정 시 기본값은 `http://localhost:3000`입니다. canonical, 사이트맵, robots, OG 이미지 URL, 결과 카드의 도메인에 반영됩니다. 직접 업로드할 때도 주소를 설정하고 다시 빌드한 `out/`의 내용을 사용합니다. Cloudflare Pages Functions나 별도 서버가 필요하지 않습니다.

배포 전에 `src/app/contact/page.tsx`와 `src/app/privacy/page.tsx`의 `hello@example.com`을 운영자 이메일로 교체하세요. 광고 자리는 비어 있습니다.

## 데이터와 채점

- `src/data/`에 질문, 결과, FAQ, 띠 데이터를 두고, `src/lib/score.ts`가 0부터 시작하는 보기 번호 12개를 받습니다. 주 유형에 3점, 보조 유형에 1점이 부여됩니다.
- 동점이면 주 유형으로 선택한 횟수, 주 유형으로 처음 등장한 순서, `src/lib/types.ts`의 유형 순서를 차례로 적용합니다.
- 원안에서 귀인(15.2663%), 점프(15.1632%), 이동(9.1436%)이 허용 범위를 벗어나 보조 유형 두 곳을 조정했습니다. Q1 ‘성장’은 점프에서 이동으로, Q9 ‘관계를 한 번 정리한다’는 귀인에서 회복으로 바꿨습니다.

| 유형 | 조합 수 | 비율 |
| --- | ---: | ---: |
| 귀인 | 2,335,584 | 13.9212% |
| 점프 | 2,341,288 | 13.9552% |
| 문서 | 2,396,999 | 14.2872% |
| 재물 | 1,845,686 | 11.0011% |
| 회복 | 1,852,068 | 11.0392% |
| 정리 | 2,266,118 | 13.5071% |
| 이동 | 1,775,178 | 10.5809% |
| 표현 | 1,964,295 | 11.7081% |

## 화면 확인

모바일 360px에서 시작하기, 띠 선택과 건너뛰기, 12문항, 결과, FAQ와 안내 페이지를 확인합니다. 각 화면의 `document.documentElement.scrollWidth`가 `clientWidth`와 같아야 합니다. Tab과 Enter로 보기와 이전 버튼을 선택할 수 있습니다. 새로고침 후 이어서 응답하고, 결과 화면에서 저장한 PNG가 1080×1920인지 확인합니다.

결과 URL은 `/r/guin/?z=양`과 같은 형식입니다. 띠를 건너뛰면 쿼리 문자열이 없습니다. [일러스트 제작 정보와 프롬프트](docs/illustration.md)를 참고하세요.
