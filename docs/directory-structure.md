# Reactプロジェクト ディレクトリ構造 比較・採用決定

## 概要

ディレクトリ構造の選択は、プロジェクトの保守性・チーム分担・スケーラビリティに直結する。
構造が悪いと「どこを変えれば良いかわからない」「変更の影響範囲が見えない」「新人がキャッチアップに時間を取られる」といった問題が積み重なる。

これはコードの書き方ではなく、**どうコードを整理するか**の問題である。規約として統一しておく理由は具体的で、プロジェクト間でディレクトリ構造が異なると、チーム異動時のキャッチアップコストが増大し、コードレビューの基準もブレる。統一することでこれらのコストを削減できる。

---

## 主要アプローチ一覧

| アプローチ             | 分類軸              | 概要                                                                                                                                                   | 適するプロジェクト規模         |
| ---------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------ |
| Layer-based            | 技術的役割          | `components/`, `hooks/`, `api/` 等の技術レイヤーで分類                                                                                                 | 小〜中規模                     |
| Feature-based          | 業務機能            | `features/auth/`, `features/todos/` のように機能単位で分類（Screaming Architectureの考え方を取り入れたもの）                                           | 中〜大規模                     |
| Screaming Architecture | 設計思想            | 「ディレクトリ構造がアプリの目的を叫ぶべき」という設計思想。特定のディレクトリレイアウトではなく、Feature-basedやFSDはこの思想を具体化した実装パターン | 思想のため規模問わず           |
| Atomic Design          | UIの粒度            | `atoms/`, `molecules/`, `organisms/`, `templates/`, `pages/` で分類                                                                                    | UIライブラリ・デザインシステム |
| Feature-Sliced Design  | 責務レイヤー × 機能 | `app/`, `pages/`, `widgets/`, `features/`, `entities/`, `shared/` の6層                                                                                | 大規模                         |

---

## Layer-based vs Feature-based 詳細比較

Todoアプリ（認証・Todo管理・プロジェクト管理機能）を例に比較する。

### Layer-basedの構造例

```
src/
├── components/
│   ├── button/
│   ├── modal/
│   ├── text-field/
│   ├── header/
│   ├── footer/
│   ├── todo-item/
│   ├── todo-list/
│   ├── todo-form/
│   ├── edit-todo-modal/
│   ├── project-list/
│   ├── create-project-form/
│   ├── login-form/
│   └── signup-form/
├── hooks/
│   ├── use-auth.ts
│   ├── use-todo-list.ts
│   ├── use-todo-form.ts
│   ├── use-modal.ts
│   └── use-project-list.ts
├── contexts/
│   ├── auth.context.ts
│   ├── todo-list.context.ts
│   └── modal.context.ts
├── api/
│   ├── auth.ts
│   ├── todos.ts
│   └── projects.ts
├── types/
│   ├── auth.ts
│   ├── todo.ts
│   └── project.ts
├── utils/
│   ├── format-date.ts
│   └── validate.ts
└── routes/
```

### Feature-basedの構造例

```
src/
├── features/
│   ├── auth/
│   │   ├── api/
│   │   │   └── auth-api.ts
│   │   ├── components/
│   │   │   ├── login-form/
│   │   │   └── signup-form/
│   │   ├── hooks/
│   │   │   └── use-auth.ts
│   │   └── types/
│   │       └── auth.ts
│   ├── todos/
│   │   ├── api/
│   │   │   └── todos-api.ts
│   │   ├── components/
│   │   │   ├── todo-item/
│   │   │   ├── todo-list/
│   │   │   ├── todo-form/
│   │   │   └── edit-todo-modal/
│   │   ├── hooks/
│   │   │   ├── use-todo-list.ts
│   │   │   └── use-todo-form.ts
│   │   └── types/
│   │       └── todo.ts
│   └── projects/
│       ├── api/
│       ├── components/
│       ├── hooks/
│       └── types/
├── components/
│   └── ui/
│       ├── button/
│       ├── modal/
│       └── text-field/
├── hooks/
│   └── use-modal.ts
├── lib/
│   └── utils.ts
└── routes/
```

### 具体シナリオでの比較

#### シナリオ1: 「Todoの期限切れ通知機能を追加する」

**Layer-based**
`components/` に通知コンポーネントを追加し、`hooks/` に `use-due-date-notification.ts` を追加し、`api/todos.ts` を修正し、`types/todo.ts` に型を追加し、`contexts/todo-list.context.ts` を更新する。
合計5つのディレクトリ（`components/`, `hooks/`, `api/`, `types/`, `contexts/`）を横断し、すべて別々の場所に散らばる。
**変更の影響範囲が見えにくく、見落としが起きやすい。**

**Feature-based**
`features/todos/` の中に通知コンポーネント・フック・API呼び出し・型をまとめて追加する。
`features/todos/` だけ見れば変更が完結する。

#### シナリオ2: 「Todoの削除がバグっている」

**Layer-based**
`components/todo-item/` を確認 → `hooks/use-todo-list.ts` を確認 → `api/todos.ts` を確認 → `contexts/todo-list.context.ts` を確認、と4箇所を順番に辿る必要がある。
**デバッグのたびにディレクトリをジャンプし続ける。**

**Feature-based**
`features/todos/` の中だけを見ればよい。
コンポーネント・フック・APIがひとつの場所に集まっているため、原因を特定するコストが低い。

#### シナリオ3: 「新人がプロジェクトに参加した」

**Layer-based**
`components/` を開くと `button/`, `modal/`, `todo-item/`, `login-form/`, `project-list/` が平列に並んでいる。汎用UIと業務コンポーネントが混在しており、**アプリが何をするものかフォルダ名からはわからない。**

**Feature-based**
`features/` を開くと `auth/`, `todos/`, `projects/` が並んでいる。業務構造が一目でわかり、「認証まわりを触りたい」なら `auth/` を開けばよいと直感的に判断できる。

### 比較表

| 観点                     | Layer-based                                            | Feature-based                              |
| ------------------------ | ------------------------------------------------------ | ------------------------------------------ |
| 初期コスト               | 低（構造がシンプルで迷いにくい）                       | 中（feature境界の設計が必要）              |
| コロケーション           | 低（関連ファイルが分散）                               | 高（関連ファイルが同一feature内）          |
| 機能追加のしやすさ       | 低（複数ディレクトリを横断）                           | 高（featureディレクトリ内で完結）          |
| 機能削除のしやすさ       | 低（散らばったファイルをすべて探す必要）               | 高（featureディレクトリごと削除できる）    |
| チーム分担               | 低（レイヤー単位は分担しにくい）                       | 高（feature単位で担当を分けられる）        |
| 依存関係の管理           | 低（任意のファイルが任意のファイルをimportできる）     | 高（feature間依存を禁止しやすい）          |
| 命名衝突                 | 高（同一ディレクトリに全機能のファイルが集まる）       | 低（feature内でスコープが切れる）          |
| 技術レイヤー横断の共通化 | 高（全featureのhooksが `hooks/` に集まり一覧しやすい） | 低（共通化したものだけ `hooks/` に上がる） |
| 学習リソースの豊富さ     | 高（チュートリアルや入門記事の多くがこの構造を採用）   | 中（参考実装はあるが標準はない）           |
| 小規模プロジェクト       | 高（オーバーヘッドが少ない）                           | 中（feature分割の恩恵が小さい）            |
| 大規模プロジェクト       | 低（ファイル数が増えると破綻しやすい）                 | 高（スケールしやすい）                     |
| 新人の理解しやすさ       | 低（業務構造がわからない）                             | 高（featureがビジネスドメインを反映）      |

---

## Layer-basedの本質的な問題

`components/ui/` と `components/todo/` のようにサブディレクトリで分類する工夫で、ディレクトリ内の見通し問題はある程度緩和できる。

しかしサブ分類では解決できない問題がある。**1つの機能変更が複数レイヤーを横断する**という構造的な弱点だ。

Layer-basedでは「認証」という業務概念が `components/login-form/`, `hooks/use-auth.ts`, `api/auth.ts`, `contexts/auth.context.ts`, `types/auth.ts` に分散している。これはアーキテクチャの選択であり、サブディレクトリを増やしても変わらない。

結果として:

- 機能追加・変更のたびに複数レイヤーを横断する。変更の影響範囲がファイルツリーから見えない
- 「auth機能を削除してほしい」という依頼に対して、全レイヤーを grep で探し回る必要がある
- コードレビューで「このPRはauth機能の変更だ」と判断するには、散らばったファイルを全部確認しなければならない

---

## Feature-basedの注意点

### 「共有 vs feature固有」の判断基準

feature固有のものを共有に昇格させるタイミングは「2つ以上のfeatureで使われるとき」。
最初から共有に置くと、どこからでも参照できる「なんでもフォルダ」になる。

```
src/
├── components/ui/   # 純粋なUIコンポーネント（業務知識なし）
├── hooks/           # 複数featureで使う共有フック
├── lib/             # 汎用ユーティリティ
└── features/        # 業務固有のコード
```

`components/ui/` には業務知識を持たせない。`Button` が `Todo` の型をimportしていたら、それは `features/todos/components/` に置くべきコンポーネントである。

### feature間の依存禁止

`features/todos/` が `features/auth/` を直接importするのは禁止。
feature間で共有が必要なものは `components/`, `hooks/`, `lib/` に移動する。

ESLintで機械的に禁止するには `eslint-plugin-boundaries` が適している（`import/no-restricted-paths` はfeatureごとにzoneを手動定義する必要があり、featureが増えるたびに設定を更新しなければならないため実用的でない）。

設定の考え方は [bulletproof-react の ESLint 設定](https://github.com/alan2207/bulletproof-react) を参照。プロジェクトのESLint設定ファイルに採用ルールを記載する。

### 依存の方向

```
app（routes/, main.tsx）
  ↓ imports
features（auth/, todos/, projects/）
  ↓ imports
shared（components/, hooks/, lib/）
```

上位レイヤーが下位レイヤーをimportする一方向依存。逆方向のimportは禁止。
`shared` が `features` をimportすると、shared側が業務知識を持ち始め、再利用できなくなる。

---

## 採用決定

**Feature-basedを採用する。**

Layer-basedは学習リソースが豊富で初期コストが低く、小規模では十分機能する。ただし商用プロダクトでは機能追加・削除・担当分担が継続的に発生し、1つの機能変更が複数レイヤーを横断するコストが積み重なる。feature単位でのコロケーションが実用上の優位性を持つと判断した。

Feature-basedであれば:

- 機能追加・削除がfeatureディレクトリ単位で完結し、影響範囲が明確になる
- チームが機能単位で担当を分け、他featureへの意図しない変更を防ぎやすくなる
- 新人がコードベースを読む際、業務ドメインから入れるため理解が早い

feature間依存の禁止はESLintで強制し、ルールを意識せずとも守られる状態を目指す。

---

## References

- [bulletproof-react - Project Structure](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md)
- [Screaming Architecture - Evolution of a React folder structure](https://dev.to/profydev/screaming-architecture-evolution-of-a-react-folder-structure-4g25)
- [React Project Structure for Scale](https://www.developerway.com/posts/react-project-structure)
- [React Project Structure](https://sandroroth.com/blog/project-structure/)
- [Feature-Sliced Design](https://feature-sliced.design/)
