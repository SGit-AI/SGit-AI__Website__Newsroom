# memo-13: show the LinkedIn cover on the page

Dinis Cruz, in this session, 3 December 2026: "Sorry what I mean is to actually show this image on the page https://newsroom.sgit.ai/articles/banners/the-jobs-were-already-going.jpg".

The banner is the LinkedIn cover the build already draws for every article (1920 by 1080, title and key ideas). The "Posting this article on LinkedIn?" box at the end of each page named it only as a download link. The box is written by sgit.ai's generator, so the change is made where this site already adjusts that box: admin/build/sync_newsroom.py, item 17. The cover is drawn under the box's line, linked to the same download, lazy-loaded so it costs nothing until a reader reaches the end, and styled inline so the imported stylesheet stays byte for byte. It applies to every page whose box links a cover.
