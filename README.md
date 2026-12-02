# kaive-apt

계양신도시 카이브 유보라의 분양 안내 사이트입니다. React, Vite, TanStack Router, Tailwind CSS로 실행합니다.

## 로컬 실행

Node.js 22.13 이상 또는 24 이상이 필요합니다.

```powershell
npm.cmd ci
npm.cmd run dev
```

## 빌드

```powershell
npm.cmd run build
npm.cmd run preview
```

배포 결과물은 `dist/`에 생성됩니다. 홈과 `/about/` 등 각 메뉴의 HTML, `sitemap.xml`, `robots.txt`가 포함됩니다.

사이트 이미지는 `src/assets/site/`에 있습니다. 메인 영상, 웹 폰트, 지도 링크는 외부 서비스를 사용합니다. 관심고객등록 화면의 양식은 입력 확인용입니다. 실제 분양 상담은 화면에 표시된 전화로 할 수 있습니다.

## 네이버 서치어드바이저 등록

1. [웹마스터 도구](https://searchadvisor.naver.com/console/board)에서 `https://kaive-ubora.site`를 등록하고 **HTML 태그** 방식으로 소유 확인을 선택합니다.
2. 발급된 `naver-site-verification` 메타 태그의 `content` 값만 GitHub 저장소의 **Settings → Secrets and variables → Actions → Variables**에 `NAVER_SITE_VERIFICATION` 변수로 등록합니다.
3. **Actions → Deploy to GitHub Pages → Run workflow**에서 `main`을 재배포한 뒤 네이버에서 **소유 확인**을 실행합니다.
4. **요청 → 사이트맵 제출**에서 `https://kaive-ubora.site/sitemap.xml`을 제출합니다.
