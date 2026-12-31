# 2027 신년운세 테스트

Next.js App Router, TypeScript, Tailwind CSS로 구현한 한국어 정적 웹사이트입니다. 띠는 선택 사항이며 결과 카드에만 표시됩니다. 채점은 브라우저에서 수행하고, 테스트 도중에만 현재 탭의 `sessionStorage`에 진행 상태를 보관합니다. 서버, DB, 로그인, 외부 API가 필요하지 않습니다.

## 로컬 실행

Node.js 20.9 이상과 npm을 사용합니다.

```sh
npm ci
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인합니다. 개발 서버의 기본 주소는 localhost이며 정적 빌드의 기본 주소는 [https://fortune.rodislab.com/](https://fortune.rodislab.com/)입니다.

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
| 공개 주소 | `NEXT_PUBLIC_SITE_URL=https://fortune.rodislab.com` |

현재 도메인을 유지하면 공개 주소를 따로 지정할 필요가 없습니다. 도메인 변경 시 Cloudflare Pages의 프로덕션 빌드 환경 변수 `NEXT_PUBLIC_SITE_URL`에 경로 없는 HTTPS 주소를 지정하고 다시 빌드하세요. 대표 URL, 사이트맵, robots.txt, 공유 이미지와 결과 카드에 함께 반영됩니다. 정적 빌드에서 localhost를 지정하면 운영 기본 주소를 사용합니다.

문의와 개인정보처리방침 페이지는 `src/lib/site.ts`의 `contactEmail` 값인 `help@rodislab.com`을 함께 사용합니다. 이메일 수신을 위한 Cloudflare Email Routing은 사이트 배포와 별도로 설정합니다.

## 검색엔진 등록과 확인

1. [Google Search Console](https://search.google.com/search-console)에서 URL 접두어 속성으로, [네이버 서치어드바이저](https://searchadvisor.naver.com/)에서 사이트로 `https://fortune.rodislab.com/`을 등록합니다.
2. 네이버 소유 확인 태그는 홈페이지에 기본으로 포함됩니다. 인증값을 교체하려면 Cloudflare Pages 프로덕션 환경 변수 `NAVER_SITE_VERIFICATION`에 새 태그의 `content` 값만 입력합니다. Google에서 HTML 태그 방식을 사용할 때는 `GOOGLE_SITE_VERIFICATION`에 Google 태그의 `content` 값만 입력합니다.
3. 변경 사항을 배포한 뒤 각 서비스에서 소유 확인을 완료하고 [사이트맵](https://fortune.rodislab.com/sitemap.xml)을 제출합니다. [robots.txt](https://fortune.rodislab.com/robots.txt)에서도 같은 사이트맵 주소를 확인할 수 있습니다.
4. URL 검사에서 홈과 결과 페이지 하나를 확인합니다. 띠를 포함한 공유 주소도 대표 URL은 쿼리 없는 유형 주소입니다. 예를 들어 `/r/guin/?z=양`의 대표 주소는 `https://fortune.rodislab.com/r/guin/`입니다.

`npm run build`가 끝나면 `scripts/check-seo.mjs`가 자동으로 공개 페이지 13개의 대표 URL, 제목·설명 중복, 공유 이미지, 홈페이지의 유형별 링크, 구조화 데이터, 404 색인 제외를 검사합니다. 이미 생성한 파일은 `npm run postbuild`로 다시 검사할 수 있습니다.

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

제목과 로고에는 [Black Han Sans](https://github.com/google/fonts/tree/main/ofl/blackhansans), 본문과 버튼에는 [Gmarket Sans](https://corp.gmarket.com/fonts/) Medium 및 Bold를 사용합니다. 글꼴 파일과 사용 허가문은 `public/fonts/`에 있습니다. 외부 폰트 서버 연결이나 추가 설치 없이 정적 파일로 제공됩니다.

모바일 360px에서 시작하기, 띠 선택과 건너뛰기, 12문항, 결과, FAQ와 안내 페이지를 확인합니다. 각 화면의 `document.documentElement.scrollWidth`가 `clientWidth`와 같아야 합니다. Tab과 Enter로 보기와 이전 버튼을 선택할 수 있습니다. 새로고침 후 이어서 응답하고, 결과 화면에서 저장한 PNG가 1080×1920인지 확인합니다.

결과 URL은 `/r/guin/?z=양`과 같은 형식입니다. 띠를 건너뛰면 쿼리 문자열이 없습니다. [일러스트 제작 정보와 프롬프트](docs/illustration.md)를 참고하세요.
