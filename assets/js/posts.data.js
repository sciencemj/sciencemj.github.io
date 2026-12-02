/* Writing entries — the source of truth for writing.html and the landing page.

   Fields
     date   YYYY-MM-DD, used for the "Mon YYYY" label and the sort order (newest first)
     kind   Post | Report | Talk — shown as a small label
     lang   "ko" | "en" — shown as a KO/EN badge; omit to hide it
     title  plain text
     url    "posts/<slug>.html" for a post in this repo, or a full https:// URL for a
            report on another repo's Pages site. External URLs open in a new tab.
     tags   0-3 short labels

   Edited by the local admin tool (`bun admin/server.js`) or by hand.
   Array body must stay valid JSON: pages.js and the admin server both parse it. */
window.PORTFOLIO_POSTS = [
  {"date":"2026-12-02","kind":"Report","lang":"en","title":"How Much More Can One GPU Serve?","url":"https://sciencemj.github.io/llm-serving-research/report.html","tags":["LLM Serving","Benchmark"]},
  {"date":"2026-11-04","kind":"Report","lang":"en","title":"What Drives Airbnb Prices in Toronto?","url":"https://sciencemj.github.io/toronto-airbnb-pricing/report.html","tags":["Regression","Data Analysis"]},
  {"date":"2026-08-15","kind":"Post","lang":"ko","title":"Attention Is All You Need 논문 요약","url":"posts/attention-is-all-you-need.html","tags":["Deep Learning","Transformer"]},
  {"date":"2026-08-05","kind":"Post","lang":"ko","title":"Batch Normalization","url":"posts/batch-normalization.html","tags":["Deep Learning"]},
  {"date":"2026-08-04","kind":"Post","lang":"ko","title":"역전파의 원리","url":"posts/backpropagation.html","tags":["Deep learning"]}
];
