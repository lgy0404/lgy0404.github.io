---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<style>
  .page__content a,
  .page__content a:hover,
  .page__content a:focus,
  .page__content a:visited {
    text-decoration: none;
  }

  .author__name {
    white-space: nowrap;
  }

  .news-feed {
    font-size: 1.05em;
    line-height: 1.5;
  }
  .news-feed .news-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .news-feed .news-item {
    display: grid;
    grid-template-columns: 4em minmax(0, 1fr);
    gap: 0.65em;
    margin: 0;
    padding: 0.32em 0;
    font-size: inherit;
    line-height: inherit;
  }
  .news-date {
    color: #65768a;
    font-variant-numeric: tabular-nums;
    font-size: 0.92em;
    white-space: nowrap;
    padding-top: 0.08em;
  }
  .news-content {
    display: flex;
    align-items: baseline;
    gap: 0.4em;
    min-width: 0;
  }
  .news-emoji {
    flex: 0 0 1.1em;
    font-size: 0.95em;
    line-height: 1;
  }
  .news-text {
    flex: 1;
    min-width: 0;
  }
  .news-feed .news-text p {
    margin: 0;
    font-size: inherit;
    line-height: inherit;
  }
  .news-archive {
    margin-top: 0.5em;
    border-top: 1px solid #e7edf2;
  }
  .news-archive summary {
    width: fit-content;
    padding: 0.65em 0;
    color: #276b9c;
    cursor: pointer;
    font-size: 0.92em;
    font-weight: 600;
  }
  .news-archive summary:hover {
    color: #17476b;
  }
  .news-archive summary:focus-visible {
    outline: 2px solid #276b9c;
    outline-offset: 4px;
    border-radius: 2px;
  }
  .news-count {
    margin-left: 0.7em;
    color: #65768a;
    font-size: 0.9em;
    font-weight: 400;
  }
  .news-show-less,
  .news-archive[open] .news-show-all {
    display: none;
  }
  .news-archive[open] .news-show-less {
    display: inline;
  }
  @media (max-width: 480px) {
    .news-feed {
      font-size: 1.1em;
    }
    .news-feed .news-item {
      grid-template-columns: 3.8em minmax(0, 1fr);
      gap: 0.5em;
      padding: 0.4em 0;
    }
  }

  .talk-entry {
    padding: 0.5em 0 0.75em;
    border-bottom: 1px solid #ececec;
  }
  .talk-entry:last-child {
    border-bottom: 0;
  }
  .talk-entry .talk-title {
    margin: 0;
    font-size: 1.1em;
    line-height: 1.5;
    text-wrap: balance;
  }
  .talk-entry .talk-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3em 1em;
    margin: 0.4em 0 0;
    color: #65768a;
    font-size: 0.95em;
    line-height: 1.6;
  }
  .talk-date {
    font-variant-numeric: tabular-nums;
  }
  .talk-slides {
    font-weight: 600;
    white-space: nowrap;
  }

  .author-more {
    display: inline;
  }
  .author-more .author-toggle {
    display: none;
  }
  .author-more .more-label,
  .author-more .author-rest {
    color: #888;
    text-decoration: underline dotted;
    text-underline-offset: 2px;
  }
  .author-more .more-label {
    display: inline;
    margin: 0;
    cursor: pointer;
  }
  .author-more .author-rest {
    display: none;
    margin: 0;
    cursor: pointer;
  }
  .author-more .author-toggle:checked + .more-label {
    display: none;
  }
  .author-more .author-toggle:checked ~ .author-rest {
    display: inline;
  }

  .paper-card {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 1.25rem 0;
    border-bottom: 1px solid #ececec;
  }
  .paper-card:first-of-type {
    padding-top: 0.5rem;
  }
  .paper-card__image {
    flex: 0 0 min(42%, 380px);
    max-width: 380px;
  }
  .paper-card__thumb {
    position: relative;
  }
  .paper-card__image a {
    display: block;
  }
  .paper-card__image img {
    display: block;
    width: 100%;
    height: auto;
    border: 1px solid #ddd;
    border-radius: 4px;
    background: #fff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  }
  .paper-card__badge {
    position: absolute;
    top: 7px;
    left: -10px;
    z-index: 1;
    padding: 0.28rem 0.75rem;
    border-radius: 0;
    color: #fff;
    font-size: 0.78em;
    font-weight: 700;
    line-height: 1.2;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  }
  .paper-card__badge--venue {
    background: #113fa8;
  }
  .paper-card__badge--preprint {
    background: #666;
  }
  .paper-card__content {
    flex: 1 1 auto;
    min-width: 0;
  }
  .paper-card__title {
    margin: 0 0 0.35rem;
    font-size: 1.05em;
    line-height: 1.45;
  }
  .paper-card__meta {
    font-size: 0.98em;
    line-height: 1.7;
  }
  .paper-card__venue {
    font-size: 0.98em;
    line-height: 1.7;
  }
  .paper-card__links {
    margin-top: 0.2rem;
    font-size: 0.93em;
    line-height: 1.7;
  }
  .paper-card__highlights {
    margin: 0.55rem 0 0;
    padding-left: 1.2rem;
    font-size: 0.95em;
    color: #444;
  }
  .paper-card__highlights li {
    margin-bottom: 0.35rem;
  }
  .profile-stats img {
    border: 1px solid #ccc;
    border-radius: 4px;
    margin: 0 0.15rem 0.2rem 0;
    vertical-align: middle;
  }
  .edu-logo {
    width: auto;
    height: 1.35em;
    margin-right: 0.25em;
    vertical-align: -0.22em;
  }
  .edu-logo--cumt {
    height: 1.25em;
  }
  .intro-affiliation {
    white-space: nowrap;
  }
  .intro-affiliation .intro-logo {
    display: inline-block;
    width: 1.15em;
    height: 1.15em;
    margin-right: 0.2em;
    vertical-align: -0.2em;
    object-fit: contain;
  }
  .intro-affiliation .intro-logo--zju {
    width: 1.25em;
    height: 1.25em;
    vertical-align: -0.25em;
  }
  .intro-affiliation .intro-logo--vivo {
    width: 2.2em;
    height: 0.7em;
    vertical-align: -0.02em;
  }
  .internship-logos {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: center;
    gap: 2rem;
    max-width: 720px;
    margin: 1.5rem 0 2rem;
  }
  .internship-logos a {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 80px;
    padding: 0.5rem;
    border-radius: 4px;
  }
  .internship-logos a:focus-visible {
    outline: 2px solid #276b9c;
    outline-offset: 4px;
  }
  .internship-logos img {
    display: block;
    width: 180px;
    max-width: 100%;
    height: 64px;
    object-fit: contain;
  }
  .internship-logos .internship-logo--vivo {
    width: 140px;
  }
  @media (max-width: 480px) {
    .internship-logos {
      gap: 0.75rem;
      margin: 1rem 0 1.5rem;
    }
    .internship-logos a {
      min-height: 64px;
      padding: 0.25rem;
    }
    .internship-logos img {
      height: 48px;
    }
  }
  @media (max-width: 900px) {
    .paper-card {
      flex-direction: column;
      gap: 1rem;
    }
    .paper-card__image {
      flex-basis: auto;
      max-width: 100%;
      width: 100%;
    }
  }
</style>

<span class='anchor' id='about-me'></span>
# About me

I am a Ph.D. candidate in the Department of Control Science and Engineering at <span class="intro-affiliation"><img class="intro-logo intro-logo--zju" src="/images/logos/zju-logo-1.webp" alt="" aria-hidden="true" decoding="async">Zhejiang University (ZJU)</span>, where I have been since 2023, under the supervision of [Prof. Yong Liu](https://person.zju.edu.cn/yongliu), [Prof. Jiangning Zhang](https://zhangzjn.github.io/), and [Dr. Liang Liu](https://scholar.google.com/citations?user=Kkg3IPMAAAAJ&hl=en) at the [ZJU APRIL Lab](https://april.zju.edu.cn/). My research experience includes internships and collaborations with <a class="intro-affiliation" href="https://www.vivo.com.cn/"><img class="intro-logo intro-logo--vivo" src="/images/logos/vivo-logo.svg" alt="" aria-hidden="true" decoding="async">vivo AI Lab</a>, <a class="intro-affiliation" href="https://www.kuaishou.com/"><img class="intro-logo" src="/images/logos/kuaishou-icon.webp" alt="" aria-hidden="true" decoding="async">Kuaishou</a>, and the <a class="intro-affiliation" href="https://qwen.ai/"><img class="intro-logo" src="/images/logos/qwen-icon.webp" alt="" aria-hidden="true" decoding="async">Qwen Team</a>. My research explores the foundations of **universal digital agents**: intelligent systems that can understand digital environments, adapt to new tasks, and assist people across apps, devices, and software workflows.

{% include research-note.html %}

{% include profile-metrics.html %}

<span class='anchor' id='news'></span>
# 🔥 News

{% include news.html %}

<span class='anchor' id='selected-work'></span>
# 📝 Selected Work

<div class="paper-card">
  <div class="paper-card__image">
    <div class="paper-card__thumb">
      <span class="paper-card__badge paper-card__badge--venue">Preprint</span>
      <a href="https://arxiv.org/abs/2610.08699">
        <img src="./images/paper-images/nanomuse-teaser.webp" alt="nanoMuse: one agent on every device, one conversation between them" width="1200" height="697" loading="lazy" decoding="async">
      </a>
    </div>
  </div>
  <div class="paper-card__content">
    <p class="paper-card__title"><a href="https://arxiv.org/abs/2610.08699"><strong>nanoMuse: An Open-Source Personal Agent for Every Device You Own</strong></a></p>
    <div class="paper-card__meta"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> <strong><u>Guangyi Liu</u></strong>, Yong Liu, and Jiangning Zhang.</div>
    <ul class="paper-card__highlights">
      <li>Defines the personal agent in five questions and three horizons, analyzes Meta's Muse from its public record and production prompt, and presents nanoMuse as its open-source (GPL-3.0) counterpart.</li>
      <li>Runs one agent and one conversation across Android, iOS, desktop, and web via a self-hostable relay, with screen-operating Hands, a Sentinel gating every action, file-based memory, and a user-chosen model.</li>
    </ul>
    <div class="paper-card__links"><a href="https://github.com/nano-muse/nanoMuse"><img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/nano-muse/nanoMuse?style=flat-square&logo=github&logoColor=black&labelColor=white&color=white&label=Stars&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a> <a href="https://scholar.google.com/citations?user=XqQp-fkAAAAJ&hl=zh-CN"><img alt="Google Scholar citations" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Flgy0404%2Flgy0404.github.io%2Frefs%2Fheads%2Fgoogle-scholar-stats%2Fgs_data.json&query=%24.publication_metrics.nanomuse.num_citations&label=Citations&color=white&logo=Google%20Scholar&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a> <a class="hf-paper-badge" href="https://huggingface.co/papers/2610.08699" aria-label="Hugging Face Daily Paper #2"><img class="hf-brand-logo" src="/images/logos/hugging-face.svg" alt="" aria-hidden="true" loading="lazy" decoding="async"><span>HF Daily Paper</span><span class="hf-paper-badge__rank">#2</span></a></div>
  </div>
</div>

<div class="paper-card">
  <div class="paper-card__image">
    <div class="paper-card__thumb">
      <span class="paper-card__badge paper-card__badge--venue">AAAI 2027</span>
      <a href="https://arxiv.org/abs/2606.19930">
        <img src="./images/paper-images/mobileforge-main-performance.webp" alt="MobileForge main performance" width="1200" height="410" loading="lazy" decoding="async">
      </a>
    </div>
  </div>
  <div class="paper-card__content">
    <p class="paper-card__title"><a href="https://arxiv.org/abs/2606.19930"><strong>MobileForge: Annotation-Free Adaptation for Mobile GUI Agents with Hierarchical Feedback-Guided Policy Optimization</strong></a></p>
    <div class="paper-card__meta"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> <strong><u>Guangyi Liu</u></strong>, Pengxiang Zhao, Gao Wu, Yiwen Yin, Mading Li, <span class="author-more"><input type="checkbox" id="author-more-0" class="author-toggle"><label for="author-more-0" class="more-label">6 More Authors</label><label for="author-more-0" class="author-rest"> Liang Liu, Congxiao Liu, Zhang Qi, Mengyan Wang, Liang Guo, and Yong Liu.</label></span></div>
    <ul class="paper-card__highlights">
      <li>Identifies two bottlenecks in annotation-free mobile GUI adaptation and proposes MobileGym to unify target-app exploration, curriculum mining, rollout execution, and hierarchical evaluation.</li>
      <li>Proposes HiFPO to turn multi-attempt feedback and corrective hints into hint-contextualized step-level GRPO updates, yielding ForgeOwl-8B as the strongest open-data mobile GUI agent in our evaluation.</li>
    </ul>
    <div class="paper-card__links"><a href="https://github.com/kwai/MobileForge"><img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/kwai/MobileForge?style=flat-square&logo=github&logoColor=black&labelColor=white&color=white&label=Stars&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a> <a href="https://scholar.google.com/citations?user=XqQp-fkAAAAJ&hl=zh-CN"><img alt="Google Scholar citations" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Flgy0404%2Flgy0404.github.io%2Frefs%2Fheads%2Fgoogle-scholar-stats%2Fgs_data.json&query=%24.publication_metrics.mobileforge.num_citations&label=Citations&color=white&logo=Google%20Scholar&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a> <a class="hf-download-badge" data-hf-paper-id="2606.19930" href="https://huggingface.co/lgy0404/collections" target="_blank" rel="noopener" title="7,819 all-time downloads across 3 models and 3 datasets" aria-label="Hugging Face: 7,819 all-time downloads across 3 models and 3 datasets"><span class="hf-download-badge__logo" aria-hidden="true"><img class="hf-brand-logo" src="/images/logos/hugging-face.svg" alt="" aria-hidden="true" loading="lazy" decoding="async"></span><span class="hf-download-badge__label">Downloads</span><strong class="hf-download-badge__value">7.8k</strong></a> <a href="https://mp.weixin.qq.com/s/la86XLaDIwOB2mHHbl0oDQ"><img alt="Media coverage: 机器之心 (Synced China)" src="https://img.shields.io/badge/%E6%9C%BA%E5%99%A8%E4%B9%8B%E5%BF%83%20%28Synced%20China%29-white?logo=wechat&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a></div>
  </div>
</div>

<div class="paper-card">
  <div class="paper-card__image">
    <div class="paper-card__thumb">
      <span class="paper-card__badge paper-card__badge--venue">ICLR 2027</span>
      <a href="https://arxiv.org/abs/2606.19926">
        <img src="./images/paper-images/memgui-agent-conact.webp" alt="MemGUI-Agent ConAct framework" width="1200" height="403" loading="lazy" decoding="async">
      </a>
    </div>
  </div>
  <div class="paper-card__content">
    <p class="paper-card__title"><a href="https://arxiv.org/abs/2606.19926"><strong>MemGUI-Agent: An End-to-End Long-Horizon Mobile GUI Agent with Proactive Context Management</strong></a></p>
    <div class="paper-card__meta"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> <strong><u>Guangyi Liu</u></strong>, Gao Wu, Congxiao Liu, Pengxiang Zhao, Mading Li, <span class="author-more"><input type="checkbox" id="author-more-1" class="author-toggle"><label for="author-more-1" class="more-label">9 More Authors</label><label for="author-more-1" class="author-rest"> Liang Liu, Hao Wang, WenHao Wang, Jiaao Li, Zhang Qi, Mengyan Wang, Liang Guo, Jiangning Zhang, and Yong Liu.</label></span></div>
    <ul class="paper-card__highlights">
      <li>Introduces MemGUI-Agent, an end-to-end long-horizon mobile GUI agent built on ConAct, which unifies history folding, UI memory, and self-describing step outputs within one policy.</li>
      <li>Constructs MemGUI-3K with 2,956 full ConAct-annotated trajectories and trains MemGUI-8B-SFT, achieving the best open-data 8B performance on MemGUI-Bench and generalizing to out-of-distribution MobileWorld.</li>
    </ul>
    <div class="paper-card__links"><a href="https://github.com/kwai/MemGUI-Agent"><img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/kwai/MemGUI-Agent?style=flat-square&logo=github&logoColor=black&labelColor=white&color=white&label=Stars&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a> <a href="https://scholar.google.com/citations?user=XqQp-fkAAAAJ&hl=zh-CN"><img alt="Google Scholar citations" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Flgy0404%2Flgy0404.github.io%2Frefs%2Fheads%2Fgoogle-scholar-stats%2Fgs_data.json&query=%24.publication_metrics.memgui_agent.num_citations&label=Citations&color=white&logo=Google%20Scholar&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a> <a class="hf-download-badge" data-hf-paper-id="2606.19926" href="https://huggingface.co/lgy0404/collections" target="_blank" rel="noopener" title="3,829 all-time downloads across 1 model and 1 dataset" aria-label="Hugging Face: 3,829 all-time downloads across 1 model and 1 dataset"><span class="hf-download-badge__logo" aria-hidden="true"><img class="hf-brand-logo" src="/images/logos/hugging-face.svg" alt="" aria-hidden="true" loading="lazy" decoding="async"></span><span class="hf-download-badge__label">Downloads</span><strong class="hf-download-badge__value">3.8k</strong></a> <a href="https://mp.weixin.qq.com/s/6xtWMKsp0uvrsPUrhVXmTw"><img alt="Media coverage: 量子位 (QbitAI)" src="https://img.shields.io/badge/%E9%87%8F%E5%AD%90%E4%BD%8D%20%28QbitAI%29-white?logo=wechat&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a></div>
  </div>
</div>

<div class="paper-card">
  <div class="paper-card__image">
    <div class="paper-card__thumb">
      <span class="paper-card__badge paper-card__badge--venue">ACM MM 2026</span>
      <a href="https://arxiv.org/abs/2602.06075">
        <img src="./images/paper-images/memgui-bench-overview.webp" alt="MemGUI-Bench overview" width="1200" height="622" loading="lazy" decoding="async">
      </a>
    </div>
  </div>
  <div class="paper-card__content">
    <p class="paper-card__title"><a href="https://arxiv.org/abs/2602.06075"><strong>MemGUI-Bench: Benchmarking Memory of Mobile GUI Agents in Dynamic Environments</strong></a></p>
    <div class="paper-card__meta"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> <strong><u>Guangyi Liu</u></strong>, Pengxiang Zhao, Yaozhen Liang, Qinyi Luo, Shunye Tang, <span class="author-more"><input type="checkbox" id="author-more-2" class="author-toggle"><label for="author-more-2" class="more-label">10 More Authors</label><label for="author-more-2" class="author-rest"> Yuxiang Chai, Weifeng Lin, Han Xiao, WenHao Wang, Siheng Chen, Zhengxi Lu, Gao Wu, Hao Wang, Liang Liu, and Yong Liu.</label></span></div>
    <ul class="paper-card__highlights">
      <li>Establishes a systematic memory taxonomy and a 128-task, 26-app benchmark where 89.8% of tasks test cross-temporal and cross-spatial memory retention under pass@1/pass@k protocols.</li>
      <li>Introduces MemGUI-Eval with Progressive Scrutiny across 3 stages and 7 hierarchical metrics, evaluating 11 agents to reveal memory deficits, baselines, and 7 failure modes.</li>
    </ul>
    <div class="paper-card__links"><a href="https://github.com/lgy0404/MemGUI-Bench"><img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/lgy0404/MemGUI-Bench?style=flat-square&logo=github&logoColor=black&labelColor=white&color=white&label=Stars&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a> <a href="https://scholar.google.com/scholar?oi=bibs&hl=en&cites=17604234699666112827,6880181861836555417"><img alt="Google Scholar citations" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Flgy0404%2Flgy0404.github.io%2Frefs%2Fheads%2Fgoogle-scholar-stats%2Fgs_data.json&query=%24.publication_metrics.memgui_bench.num_citations&label=Citations&color=white&logo=Google%20Scholar&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a> <a class="hf-download-badge" data-hf-paper-id="2602.06075" href="https://huggingface.co/lgy0404/collections" target="_blank" rel="noopener" title="3,331 all-time downloads across 2 datasets" aria-label="Hugging Face: 3,331 all-time downloads across 2 datasets"><span class="hf-download-badge__logo" aria-hidden="true"><img class="hf-brand-logo" src="/images/logos/hugging-face.svg" alt="" aria-hidden="true" loading="lazy" decoding="async"></span><span class="hf-download-badge__label">Downloads</span><strong class="hf-download-badge__value">3.3k</strong></a> <a href="https://mp.weixin.qq.com/s/7kPCQFimJzAHXrgUdZEs_Q"><img alt="Media coverage: PaperWeekly" src="https://img.shields.io/badge/PaperWeekly-white?logo=wechat&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a></div>
  </div>
</div>

<div class="paper-card">
  <div class="paper-card__image">
    <div class="paper-card__thumb">
      <span class="paper-card__badge paper-card__badge--venue">ACL 2026 Findings</span>
      <a href="https://arxiv.org/abs/2504.13805">
        <img src="./images/paper-images/learnact-teaser.webp" alt="LearnAct teaser" width="1200" height="468" loading="lazy" decoding="async">
      </a>
    </div>
  </div>
  <div class="paper-card__content">
    <p class="paper-card__title"><a href="https://arxiv.org/abs/2504.13805"><strong>LearnAct: Few-Shot Mobile GUI Agent with a Unified Demonstration Benchmark</strong></a></p>
    <div class="paper-card__meta"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> <strong><u>Guangyi Liu</u></strong>, Pengxiang Zhao, Liang Liu, Zhiming Chen, Yuxiang Chai, <span class="author-more"><input type="checkbox" id="author-more-3" class="author-toggle"><label for="author-more-3" class="more-label">9 More Authors</label><label for="author-more-3" class="author-rest"> Siheng Chen, Yaozhen Liang, WenHao Wang, Zhengxi Lu, Shuai Ren, Hao Wang, Shibo He, Yong Liu, and Wenchao Meng.</label></span></div>
    <div class="paper-card__venue"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> <strong>ACL 2026 Findings</strong></div>
    <ul class="paper-card__highlights">
      <li>Introduces LearnGUI with 2,252 offline tasks and 101 online tasks for demonstration-based learning.</li>
      <li>Designs DemoParser, KnowSeeker, and ActExecutor to extract, retrieve, and execute with human demonstration knowledge.</li>
    </ul>
    <div class="paper-card__links"><a href="https://github.com/lgy0404/LearnAct"><img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/lgy0404/LearnAct?style=flat-square&logo=github&logoColor=black&labelColor=white&color=white&label=Stars&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a> <a href="https://scholar.google.com/scholar?oi=bibs&hl=en&cites=15460424372315407973"><img alt="Google Scholar citations" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Flgy0404%2Flgy0404.github.io%2Frefs%2Fheads%2Fgoogle-scholar-stats%2Fgs_data.json&query=%24.publication_metrics.learnact.num_citations&label=Citations&color=white&logo=Google%20Scholar&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a> <a class="hf-download-badge" data-hf-paper-id="2504.13805" href="https://huggingface.co/lgy0404/collections" target="_blank" rel="noopener" title="18,478 all-time downloads across 1 dataset" aria-label="Hugging Face: 18,478 all-time downloads across 1 dataset"><span class="hf-download-badge__logo" aria-hidden="true"><img class="hf-brand-logo" src="/images/logos/hugging-face.svg" alt="" aria-hidden="true" loading="lazy" decoding="async"></span><span class="hf-download-badge__label">Downloads</span><strong class="hf-download-badge__value">18.5k</strong></a> <a href="https://mp.weixin.qq.com/s/fjNfQkFTmbxFYAL1BpRKDg"><img alt="Media coverage: 量子位 (QbitAI)" src="https://img.shields.io/badge/%E9%87%8F%E5%AD%90%E4%BD%8D%20%28QbitAI%29-white?logo=wechat&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a></div>
  </div>
</div>

<div class="paper-card">
  <div class="paper-card__image">
    <div class="paper-card__thumb">
      <span class="paper-card__badge paper-card__badge--venue">TMLR</span>
      <a href="https://arxiv.org/abs/2504.19838">
        <img src="./images/paper-images/survey-framework.webp" alt="Phone GUI agent survey taxonomy" width="1200" height="907" loading="lazy" decoding="async">
      </a>
    </div>
  </div>
  <div class="paper-card__content">
    <p class="paper-card__title"><a href="https://arxiv.org/abs/2504.19838"><strong>LLM-Powered GUI Agents in Phone Automation: Surveying Progress and Prospects</strong></a></p>
    <div class="paper-card__meta"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> <strong><u>Guangyi Liu</u></strong>, Pengxiang Zhao, Yaozhen Liang, Liang Liu, Yaxuan Guo, <span class="author-more"><input type="checkbox" id="author-more-4" class="author-toggle"><label for="author-more-4" class="more-label">16 More Authors</label><label for="author-more-4" class="author-rest"> Han Xiao, Weifeng Lin, Yuxiang Chai, Yue Han, Shuai Ren, Hao Wang, Xiaoyu Liang, WenHao Wang, Tianze Wu, Zhengxi Lu, Siheng Chen, LiLinghao, Hao Wang, Guanjing Xiong, Yong Liu, and Hongsheng Li.</label></span></div>
    <div class="paper-card__venue"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> <strong>TMLR</strong></div>
    <ul class="paper-card__highlights">
      <li>Provides a systematic map of LLM-powered mobile GUI agents, covering frameworks, models, data, evaluation, and open challenges.</li>
      <li>Clarifies how phone automation is moving from static scripts toward perception-reasoning-action agents.</li>
    </ul>
    <div class="paper-card__links"><a href="https://github.com/PhoneLLM/Awesome-LLM-Powered-Phone-GUI-Agents"><img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/PhoneLLM/Awesome-LLM-Powered-Phone-GUI-Agents?style=flat-square&logo=github&logoColor=black&labelColor=white&color=white&label=Stars&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a> <a href="https://scholar.google.com/scholar?oi=bibs&hl=en&cites=6050737529106194091,847899513706501378"><img alt="Google Scholar citations" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Flgy0404%2Flgy0404.github.io%2Frefs%2Fheads%2Fgoogle-scholar-stats%2Fgs_data.json&query=%24.publication_metrics.phone_gui_survey.num_citations&label=Citations&color=white&logo=Google%20Scholar&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a> <a href="https://mp.weixin.qq.com/s/Cmq4qidvlLB5ZL5OZ90uoA"><img alt="Media coverage: 机器之心 (Synced China)" src="https://img.shields.io/badge/%E6%9C%BA%E5%99%A8%E4%B9%8B%E5%BF%83%20%28Synced%20China%29-white?logo=wechat&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a></div>
  </div>
</div>

## Selected Collaborations

- [**Deep Time-series Forecasting Needs Kernelized Moment Balancing**](https://arxiv.org/abs/2602.00717v2) \
<span style="font-size: 0.93em;"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> Licheng Pan, Haocheng Yang, Shuting He, Han Zheng, Yuzhou Chen, **<u>Guangyi Liu</u>**, Kangning Zhang, Zhixuan Chu, Yuan Lu, and Hao Wang.</span>\
<span style="font-size: 0.93em;"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> **ICLR 2027**</span>

- [**CUA-Universe: A Scalable and Dynamic Environment for Hybrid GUI+CLI Agents**](https://arxiv.org/abs/2609.05374) \
<span style="font-size: 0.93em;"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> Haoting Shi, Wenhao Wang, Weicheng Fang, Yaozhong Liang, Tian Jin, Pengxiang Zhao, **<u>Guangyi Liu</u>**, Siheng Chen, and Yanfeng Wang.</span>\
<span style="font-size: 0.93em;"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> **AAAI 2027**</span>

- [**UI-R1: Enhancing Efficient Action Prediction of GUI Agents by Reinforcement Learning**](https://ojs.aaai.org/index.php/AAAI/article/view/38816) \
<span style="font-size: 0.93em;"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> Zhengxi Lu, Yuxiang Chai, Yaxuan Guo, Xi Yin, Liang Liu, Hao Wang, Han Xiao, Shuai Ren, Pengxiang Zhao, **<u>Guangyi Liu</u>**, Guanjing Xiong, and Hongsheng Li.</span>\
<span style="font-size: 0.93em;"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> **AAAI 2026**</span>\
<a href="https://scholar.google.com/scholar?oi=bibs&hl=en&cites=13436621043121462425,11490050979982859007"><img alt="Google Scholar citations" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Flgy0404%2Flgy0404.github.io%2Frefs%2Fheads%2Fgoogle-scholar-stats%2Fgs_data.json&query=%24.publication_metrics.ui_r1.num_citations&label=Citations&color=white&logo=Google%20Scholar&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a>

- [**A3: Android Agent Arena for Mobile GUI Agents with Essential-State Procedural Evaluation**](https://aclanthology.org/2026.findings-acl.184/) \
<span style="font-size: 0.93em;"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> Yuxiang Chai, Shunye Tang, Han Xiao, Weifeng Lin, Hanhao Li, Jiayu Zhang, Liang Liu, Pengxiang Zhao, **<u>Guangyi Liu</u>**, Guozhi Wang, Shuai Ren, Rongduo Han, Haining Zhang, Siyuan Huang, and Hongsheng Li.</span>\
<span style="font-size: 0.93em;"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> **ACL 2026 Findings**</span>\
<a href="https://scholar.google.com/scholar?oi=bibs&hl=en&cites=14530162543617210928,7058152315375786309"><img alt="Google Scholar citations" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Flgy0404%2Flgy0404.github.io%2Frefs%2Fheads%2Fgoogle-scholar-stats%2Fgs_data.json&query=%24.publication_metrics.a3.num_citations&label=Citations&color=white&logo=Google%20Scholar&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a>

- [**FedGUI: Benchmarking Federated GUI Agents across Heterogeneous Platforms, Devices, and Operating Systems**](https://arxiv.org/abs/2604.14956) \
<span style="font-size: 0.93em;"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> Wenhao Wang, Haoting Shi, Mengying Yuan, Yiquan Lin, Panrong Tong, Hanzhang Zhou, **<u>Guangyi Liu</u>**, Pengxiang Zhao, Yue Wang, and Siheng Chen.</span>\
<span style="font-size: 0.93em;"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> **ACL 2026 Findings**</span>\
<a href="https://github.com/wwh0411/FedGUI"><img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/wwh0411/FedGUI?style=flat-square&logo=github&logoColor=black&labelColor=white&color=white&label=Stars&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a> <a href="https://scholar.google.com/citations?user=XqQp-fkAAAAJ&hl=zh-CN"><img alt="Google Scholar citations" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Flgy0404%2Flgy0404.github.io%2Frefs%2Fheads%2Fgoogle-scholar-stats%2Fgs_data.json&query=%24.publication_metrics.fedgui.num_citations&label=Citations&color=white&logo=Google%20Scholar&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a>

- [**UI-Copilot: Advancing Long-Horizon GUI Automation via Tool-Integrated Policy Optimization**](https://aclanthology.org/2026.acl-long.904/) \
<span style="font-size: 0.93em;"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> Zhengxi Lu, Fei Tang, **<u>Guangyi Liu</u>**, Kaitao Song, Xu Tan, Jin Ma, Wenqi Zhang, Weiming Lu, Jun Xiao, Yueting Zhuang, and Yongliang Shen.</span>\
<span style="font-size: 0.93em;"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> **ACL 2026 Main**</span>\
<a href="https://scholar.google.com/citations?user=XqQp-fkAAAAJ&hl=zh-CN"><img alt="Google Scholar citations" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Flgy0404%2Flgy0404.github.io%2Frefs%2Fheads%2Fgoogle-scholar-stats%2Fgs_data.json&query=%24.publication_metrics.ui_copilot.num_citations&label=Citations&color=white&logo=Google%20Scholar&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a>

- [**MAS-Bench: A Unified Benchmark for Shortcut-Augmented Hybrid Mobile GUI Agents**](https://aclanthology.org/2026.acl-long.316/) \
<span style="font-size: 0.93em;"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> Pengxiang Zhao, **<u>Guangyi Liu</u>**, Yaozhen Liang, Weiqing He, Zhengxi Lu, WenHao Wang, Yuehao Huang, Yuxiang Chai, Zhaolu Kang, Yaxuan Guo, Hao Wang, Kexin Zhang, Liang Liu, and Yong Liu.</span>\
<span style="font-size: 0.93em;"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> **ACL 2026 Main**</span>\
<a href="https://scholar.google.com/scholar?oi=bibs&hl=en&cites=9453730861622247470"><img alt="Google Scholar citations" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Flgy0404%2Flgy0404.github.io%2Frefs%2Fheads%2Fgoogle-scholar-stats%2Fgs_data.json&query=%24.publication_metrics.mas_bench.num_citations&label=Citations&color=white&logo=Google%20Scholar&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a>

- [**FedMABench: Benchmarking Mobile GUI Agents on Decentralized Heterogeneous User Data**](https://aclanthology.org/2025.emnlp-main.1341/) \
<span style="font-size: 0.93em;"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> Wenhao Wang, Zijie Yu, Rui Ye, Jianqing Zhang, **<u>Guangyi Liu</u>**, Liang Liu, Siheng Chen, and Yanfeng Wang.</span>\
<span style="font-size: 0.93em;"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> **EMNLP 2025 Main (Oral)**</span>\
<a href="https://github.com/wwh0411/FedMABench"><img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/wwh0411/FedMABench?style=flat-square&logo=github&logoColor=black&labelColor=white&color=white&label=Stars&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a> <a href="https://scholar.google.com/scholar?oi=bibs&hl=en&cites=4859074859912844261"><img alt="Google Scholar citations" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Flgy0404%2Flgy0404.github.io%2Frefs%2Fheads%2Fgoogle-scholar-stats%2Fgs_data.json&query=%24.publication_metrics.fedmabench.num_citations&label=Citations&color=white&logo=Google%20Scholar&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a>

- [**MobileA3gent: Training Mobile GUI Agents Using Decentralized Self-Sourced Data from Diverse Users**](https://github.com/wwh0411/MobileA3gent) \
<span style="font-size: 0.93em;"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> Wenhao Wang, Mengying Yuan, Zijie Yu, **<u>Guangyi Liu</u>**, Rui Ye, Tian Jin, Siheng Chen, and Yanfeng Wang.</span>\
<span style="font-size: 0.93em;"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> **ACM MM 2026**</span>\
<a href="https://scholar.google.com/scholar?oi=bibs&hl=en&cites=10794877405588499537,10796259486820381126"><img alt="Google Scholar citations" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Flgy0404%2Flgy0404.github.io%2Frefs%2Fheads%2Fgoogle-scholar-stats%2Fgs_data.json&query=%24.publication_metrics.mobilea3gent.num_citations&label=Citations&color=white&logo=Google%20Scholar&style=flat-square&labelColor=white&cacheSeconds=10" style="border: 1px solid #ccc; border-radius: 4px;" loading="lazy" decoding="async"></a>

<!-- ExpAct and MobileWizard author excerpts follow the supplied Scholar record;
     ellipses preserve author order without expanding unverified names. -->
- [**ExpAct: Building and Evolving Structural and Procedural Experience for Mobile GUI Agents**](https://openreview.net/forum?id=qkSahzB9hh) \
<span style="font-size: 0.93em;"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> Shunye Tang, Yuxiang Chai, Yaxuan Guo, …, **<u>Guangyi Liu</u>**, et al.</span>\
<span style="font-size: 0.93em;"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> **Preprint, 2026**</span>

- [**MobileWizard: A Data-Efficient GUI Agent with Structured Reasoning and Progressive Reinforcement Learning**](https://openreview.net/forum?id=Aobvdp3XmP) \
<span style="font-size: 0.93em;"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> Weifeng Lin, Yuxiang Chai, Han Xiao, …, **<u>Guangyi Liu</u>**, et al.</span>\
<span style="font-size: 0.93em;"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> **Preprint**</span>

- [**CleanRM: Reward Modeling from Noisy Feedback with a Few Clean Feedback for RLHF**](https://arxiv.org/abs/2610.21138) \
<span style="font-size: 0.93em;"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> Licheng Pan, Haocheng Yang, Yuzhou Chen, Yichen Sun, Yuan Lu, Yunfei Teng, Jiajun Fan, **<u>Guangyi Liu</u>**, Zhixuan Chu, and Hao Wang.</span>\
<span style="font-size: 0.93em;"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> **Preprint, 2026**</span>

<!-- Also indexed by Scholar under the earlier title "Inverse Methods for Missing Data Imputation". -->
- [**Iterative Missing Data Imputation with Model Form Adaptation and Non-Missing Feature Supervision**](https://proceedings.neurips.cc/paper_files/paper/2025/hash/1deebc57976495c915f109a132910d8a-Abstract-Conference.html) \
<span style="font-size: 0.93em;"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> Hao Wang, Zhengnan Li, Zhichao Chen, Xu Chen, Shuting He, **<u>Guangyi Liu</u>**, Haoxuan Li, and Zhouchen Lin.</span>\
<span style="font-size: 0.93em;"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> **NeurIPS 2025**</span>

- [**Mixture of Low Rank Adaptation with Partial Parameter Sharing for Time Series Forecasting**](https://arxiv.org/abs/2505.17872) \
<span style="font-size: 0.93em;"><img src="./images/logo-author.png" style="width: 1em; position: relative; top: -0.1em;" loading="lazy" decoding="async"> Licheng Pan, Zhichao Chen, Haoxuan Li, **<u>Guangyi Liu</u>**, Zhijian Xu, Zhaoran Liu, Hao Wang, and Ying Wei.</span>\
<span style="font-size: 0.93em;"><img src="./images/logo-venue.png" style="width: 0.975em; position: relative; top: -0.115em;" loading="lazy" decoding="async"> **Preprint, 2025**</span>

<span class='anchor' id='invited-talks'></span>
# 🎤 Invited Talks

<div class="talks-list">
  {% for talk in site.data.talks %}
  <article class="talk-entry">
    <h2 class="talk-title">{{ talk.title | escape }}</h2>
    <p class="talk-meta">
      <time class="talk-date" datetime="{{ talk.date }}">{{ talk.date | date: "%Y.%m.%d" }}</time>
      <span><a href="{{ talk.event_url }}">{{ talk.event | escape }}</a> · {{ talk.track | escape }}</span>
      <span>{{ talk.location | escape }}</span>
      {% if talk.slides_url %}<a class="talk-slides" href="{{ talk.slides_url }}" aria-label="Slides for {{ talk.title | escape }}"><i class="fas fa-file-pdf" aria-hidden="true"></i> Slides</a>{% endif %}
    </p>
  </article>
  {% endfor %}
</div>

<span class='anchor' id='education'></span>
# 📖 Education

- 2025.09 - 2028.06 (Expected) | <img src="./images/logos/zju-logo-1.webp" class="edu-logo" alt="Zhejiang University logo" loading="lazy" decoding="async"> Ph.D. Student, Zhejiang University, Hangzhou \
  Advisors: [Prof. Yong Liu](https://person.zju.edu.cn/yongliu), [Prof. Jiangning Zhang](https://zhangzjn.github.io/), and [Dr. Liang Liu](https://scholar.google.com/citations?user=Kkg3IPMAAAAJ&hl=en); [ZJU APRIL Lab](https://april.zju.edu.cn/).
- 2023.06 - 2025.08 | <img src="./images/logos/zju-logo-1.webp" class="edu-logo" alt="Zhejiang University logo" loading="lazy" decoding="async"> M.S. Student, Zhejiang University, Hangzhou \
  Advisor: [Prof. Wenchao Meng](https://person.zju.edu.cn/wmeng); [ZJU NeSC Group](http://nesc.zju.edu.cn/).
- 2019.09 - 2023.06 | <img src="./images/logos/cumt-logo.webp" class="edu-logo edu-logo--cumt" alt="China University of Mining and Technology logo" loading="lazy" decoding="async"> B.Eng. in Automatic Control, China University of Mining and Technology, Xuzhou \
  Advisor: [Prof. Wei Dai](https://faculty.cumt.edu.cn/DaiW/zh_CN/img/175786/list/%7B%7B:linkUrl%7D%7D); Ranking: No.1/203 overall; National Scholarship recipient.

<span class='anchor' id='experiences'></span>
## 🤝 Internship and Cooperation

<div class="internship-logos" aria-label="Internship and cooperation organizations">
  <a href="https://www.vivo.com.cn/" aria-label="vivo AI Lab">
    <img class="internship-logo--vivo" src="{{ '/images/logos/vivo-logo.svg' | relative_url }}" alt="vivo AI Lab" loading="lazy" decoding="async">
  </a>
  <a href="https://www.kuaishou.com/" aria-label="Kuaishou">
    <img src="{{ '/images/logos/kuaishou-wordmark.webp' | relative_url }}" alt="Kuaishou" loading="lazy" decoding="async">
  </a>
  <a href="https://qwen.ai/" aria-label="Qwen Team">
    <img src="{{ '/images/logos/qwen-wordmark.webp' | relative_url }}" alt="Qwen Team" loading="lazy" decoding="async">
  </a>
</div>

# 🏆 Honors & Awards

- Silver Reviewer, ICML 2026.
- Excellent Graduate Student of Zhejiang University, 2024.
- Excellent Student Cadre of Zhejiang University, 2024.
- Jiangsu Provincial Outstanding Graduate, 2023.
- Jiangsu Provincial Outstanding Student Cadre, 2022.
- National Scholarship, 2020 and 2021.

# 🎓 Academic Service

- **Reviewer (Conferences):** ICLR, NeurIPS, ICML, ECCV, ACM MM, EMNLP.
- **Reviewer (Journals):** TMLR.

<div id="footer" style="text-align: center; font-size: 0.9em; color: #666;">
  <br>
  <div class="site-traffic" style="color: #666; font-weight: 600;">
    <span id="busuanzi_container_site_pv">Total Views: <span id="busuanzi_value_site_pv"></span></span>
    <span style="color: #999;"> | </span>
    <span id="busuanzi_container_site_uv">Unique Visitors: <span id="busuanzi_value_site_uv"></span></span>
  </div>
</div>

<script async src="//busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js"></script>

<br>
