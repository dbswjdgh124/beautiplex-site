# 뷰티플렉스 (Beautiplex Homecare) — 정적 웹사이트

`https://www.beautiplex.co.kr/` 용 초경량 정적 사이트입니다. 빌드 과정 없이 저장소 루트를 그대로 GitHub Pages에 올립니다.

## 파일 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 메인 페이지 (유일한 색인 대상, `index, follow`) |
| `404.html` | 브랜드 404 페이지 (`noindex`) |
| `CNAME` | `www.beautiplex.co.kr` |
| `robots.txt` | 전체 허용 + 사이트맵 위치 |
| `sitemap.xml` | `https://www.beautiplex.co.kr/` 1개만 포함 |
| `.nojekyll` | GitHub Pages의 Jekyll 처리 비활성화 |
| `favicon.ico` | 파비콘 |
| `assets/` | CSS, JS, 로고(WebP/PNG), 파비콘, OG 이미지 |

현재는 메인(`/`)만 공개하는 단계입니다. 지역 페이지·블로그는 이후 하나씩 추가하며, 추가할 때 `sitemap.xml`에도 해당 URL을 넣습니다.

## 1. GitHub 저장소에 올리기

1. 마스터 GitHub 계정에서 새 저장소를 만듭니다. 예: `beautiplex` (무료 플랜은 **Public** 저장소여야 Pages를 쓸 수 있습니다).
2. 이 폴더에서 원격 저장소를 연결하고 푸시합니다.

```bash
cd beautiplex-site
git remote add origin https://github.com/<username>/beautiplex.git
git push -u origin main
```

3. 저장소 **Settings → Pages** 로 이동합니다.
   - **Build and deployment → Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` 선택 후 **Save**
4. 잠시 뒤 `https://<username>.github.io/beautiplex/` 에서 페이지가 열리는지 확인합니다.

## 2. Hosting.kr DNS 설정

> DNS는 사이트 확인이 끝난 뒤 한 번에 전환합니다. 네임서버는 Hosting.kr 기본 네임서버(`ns1~4.hosting.co.kr`)로 되어 있어야 아래 레코드가 적용됩니다.

Hosting.kr 로그인 → **도메인 관리** → `beautiplex.co.kr` 선택 → **DNS 설정(레코드 관리)** 에서 기존 A/CNAME 레코드를 정리하고 아래처럼 입력합니다.

| 타입 | 호스트(이름) | 값 | TTL |
|---|---|---|---|
| A | `@` | `185.199.108.153` | 3600 |
| A | `@` | `185.199.109.153` | 3600 |
| A | `@` | `185.199.110.153` | 3600 |
| A | `@` | `185.199.111.153` | 3600 |
| CNAME | `www` | `<username>.github.io` | 3600 |

(선택) IPv6까지 지원하려면 AAAA 레코드 4개도 추가할 수 있습니다: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.

## 3. GitHub Pages 커스텀 도메인 & HTTPS

1. 저장소 **Settings → Pages → Custom domain** 에 `www.beautiplex.co.kr` 입력 후 **Save** (저장소의 `CNAME` 파일과 같은 값입니다).
2. DNS 반영 후 **Verify** 가 끝나면 **Enforce HTTPS** 체크박스를 켭니다. 인증서 발급까지 최대 24시간 걸릴 수 있습니다.
3. `https://beautiplex.co.kr/` 접속 시 `https://www.beautiplex.co.kr/` 로 넘어가는지 확인합니다.

## 4. 구글 서치콘솔

- 기존 인증 태그(`google-site-verification`)가 모든 페이지 `<head>`에 들어 있으므로 인증이 유지됩니다. 태그는 지우지 마세요.
- 전환 후 서치콘솔 **Sitemaps** 에 `sitemap.xml` 을 제출하고, **URL 검사**에서 `https://www.beautiplex.co.kr/` 색인 생성을 요청합니다.

## 로컬 미리보기

```bash
python3 -m http.server 8080
# http://localhost:8080/
```
