/* ═══════════════════════════════════════════════
   Julia Andrade — Interactive Website Script
   ═══════════════════════════════════════════════ */

// ─── Topic Data for Interactive Explore Panel ───
const topicData = {
  experience: {
    title: '🔬 Research Experience',
    html: `
      <h3>Research Experience</h3>
      <h4>Postdoctoral Fellowship — FAU Erlangen-Nürnberg (2025–present)</h4>
      <p><em>Dynamic Biomaterials for Bone Regeneration</em></p>
      <ul>
        <li>Chemical modification of biopolymers and ion-doped mesoporous bioactive glass nanoparticles (MBGNs) for controlled therapeutic ion release targeting angiogenesis and tissue integration</li>
        <li>Developing injectable hydrogel–MBGN composites with dynamic properties for scaffold-free bone regeneration</li>
        <li>Bioactivity assessment (SBF, XRD, FTIR, SEM/TEM) and in vitro evaluation using osteoblast/endothelial cell models</li>
        <li>Supervising two M.Sc. theses on therapeutic ion-doped nanoparticles</li>
      </ul>
      <h4>Ph.D. Fellowship — Empa & ETH Zürich (2023–2024)</h4>
      <p><em>Biofabrication for Spine Regeneration</em></p>
      <ul>
        <li>Developed mechanically tuned injectable hydrogel systems for load-bearing tissue regeneration</li>
        <li>Co-authored patent on crosslinked hydrogel for musculoskeletal applications (Empa/UFSC/UMinho)</li>
        <li>Co-authored Innosuisse grant proposal (CHF 2.5M) for ETH spin-off</li>
        <li>Swiss Government Excellence Scholarship awardee</li>
      </ul>
      <h4>Ph.D. Fellowship — University of Minho (2023)</h4>
      <p><em>Nanoparticles for Tissue Regeneration</em></p>
      <ul>
        <li>Synthesized laser-ablated nanoparticles for soft tissue regeneration; contributed to patent application</li>
        <li>Characterized nanoparticle–cell interactions focusing on cell invasion and tissue integration</li>
      </ul>
      <h4>Ph.D. in Materials Science — UFSC (2022–2025)</h4>
      <ul>
        <li>Developed sodium alginate/collagen hydrogel systems for bone-mimetic scaffold fabrication</li>
        <li>Engineered polymer–ceramic composites with tunable mechanical and biological properties</li>
        <li>Supervised M.Sc./B.Sc. students in biomaterials development and cell culture assays</li>
      </ul>
    `
  },

  projects: {
    title: '🧬 Projects & Publications',
    html: `
      <h3>Projects & Publications</h3>
      <h4>Current Project — Ion-Releasing MBGNs</h4>
      <p>Injectable hydrogel systems with controlled ion release for bone regeneration at FAU Erlangen-Nürnberg.</p>
      <h4>Published Work</h4>
      <ul>
        <li><strong>Effect of stearic acid on mechanical and rheological properties of PLA/HA biocomposites.</strong><br/><em>Materials Today Communications</em> (2023) — <a href="https://doi.org/10.1016/j.mtcomm.2023.106357" target="_blank">DOI: 10.1016/j.mtcomm.2023.106357</a></li>
        <li><strong>Bioprinted nano-zirconia composite scaffolds</strong> for intervertebral disc restoration (2023)</li>
        <li><strong>Surface modification of hydroxyapatite</strong> for bone tissue engineering (2019)</li>
      </ul>
      <h4>Startup — Linden Nanotechnology (2017–2019)</h4>
      <ul>
        <li>Co-founded startup for calcium phosphate-based 3D-printed scaffolds for patient-specific bone regeneration</li>
        <li>Synapse of Innovation finalist — Top 100 Startups in Brazil</li>
        <li>Supported by FGM Dental Group</li>
      </ul>
    `
  },

  awards: {
    title: '🏆 Awards & Grants',
    html: `
      <h3>Awards & Grants</h3>
      <ul>
        <li><strong>Swiss Government Excellence Scholarship</strong> — ETH Zürich (2023)<br/>
          <span class="detail-tag">International Scholarship</span> <span class="detail-tag">Switzerland</span></li>
        <li><strong>Synapse of Innovation — Top 100 Startups in Brazil</strong> (2019)<br/>
          <span class="detail-tag">Entrepreneurship</span> <span class="detail-tag">Innovation</span></li>
        <li><strong>CNPq DTI-C Scholarship</strong> for Technological Innovation (2017–2019)<br/>
          <span class="detail-tag">Research Grant</span></li>
        <li><strong>CAPES Doctoral Scholarship</strong> (2022–2025)<br/>
          <span class="detail-tag">Doctoral Funding</span></li>
        <li><strong>BRAFITEC Award</strong> — EPF Paris (2014)<br/>
          <span class="detail-tag">France-Brazil Exchange</span></li>
        <li><strong>CAPES Award — Top class 9.7/10</strong> (M.S. degree)<br/>
          <span class="detail-tag">Academic Excellence</span></li>
        <li><strong>1st Place Talents Program at Intelbras</strong> — for impactful innovation among all collaborators<br/>
          <span class="detail-tag">Industry Award</span></li>
      </ul>
      <h4>Grant Writing</h4>
      <ul>
        <li>Co-authored <strong>Innosuisse grant proposal (CHF 2.5M)</strong> for ETH spin-off — collaboration with clinicians and industry</li>
        <li>Grant writing support for collaborative applications at FAU Erlangen-Nürnberg</li>
      </ul>
    `
  },

  patents: {
    title: '📜 Patents',
    html: `
      <h3>Patents</h3>
      <ul>
        <li>
          <strong>BR 10 2025 005714 0</strong><br/>
          Electrospun PCL/AuNPs Nanofibers for Tissue Engineering (2025)<br/>
          <a href="https://busca.inpi.gov.br/pePI/" target="_blank">View on INPI →</a>
          <div style="margin-top:8px">
            <span class="detail-tag">Electrospinning</span>
            <span class="detail-tag">Gold Nanoparticles</span>
            <span class="detail-tag">Tissue Engineering</span>
          </div>
        </li>
        <li>
          <strong>Crosslinked Hydrogel for Musculoskeletal Applications</strong> (pending)<br/>
          Empa / UFSC / UMinho collaborative patent<br/>
          <div style="margin-top:8px">
            <span class="detail-tag">Hydrogels</span>
            <span class="detail-tag">Musculoskeletal</span>
            <span class="detail-tag">Pending</span>
          </div>
        </li>
      </ul>
    `
  },

  cooperations: {
    title: '🤝 Cooperations & Collaborations',
    html: `
      <h3>International Cooperations</h3>
      <p>Collaborative network spanning Europe and South America across leading research institutions and industry partners.</p>
      <div class="coop-grid">
        <div class="coop-card">
          <h5>FAU Erlangen-Nürnberg</h5>
          <p>Institute for Biomaterials — Postdoc (2025–present)</p>
        </div>
        <div class="coop-card">
          <h5>Empa & ETH Zürich</h5>
          <p>Swiss Federal Labs — Ph.D. Fellowship (2023–2024)</p>
        </div>
        <div class="coop-card">
          <h5>University of Minho</h5>
          <p>CMEMS, Portugal — Ph.D. Fellowship & Patent (2023)</p>
        </div>
        <div class="coop-card">
          <h5>UFSC Federal University</h5>
          <p>CERMAT, Brazil — Ph.D. & M.Sc. (2012–2025)</p>
        </div>
        <div class="coop-card">
          <h5>EPF Paris</h5>
          <p>Polytechnique Féminine — M.S. Industrial Engineering</p>
        </div>
        <div class="coop-card">
          <h5>Bassetti Group</h5>
          <p>Paris — Strategic data management (Areva, ASCO, 3M)</p>
        </div>
        <div class="coop-card">
          <h5>Welle Laser</h5>
          <p>Brazil's fastest-growing startup 2024 — Endeavor project</p>
        </div>
        <div class="coop-card">
          <h5>Intelbras</h5>
          <p>Leader in telecom LatAm — R&D polymer development</p>
        </div>
        <div class="coop-card">
          <h5>FGM Dental Group</h5>
          <p>Industry partner for Linden Nanotechnology startup</p>
        </div>
        <div class="coop-card">
          <h5>Whirlpool / Embraco / BNDES</h5>
          <p>Industry partnership — Innovative Materials Manufacturing</p>
        </div>
      </div>
      <h4 style="margin-top:24px">Interdisciplinary Scope</h4>
      <ul>
        <li>Collaboration with clinicians and industry partners for Innosuisse (CHF 2.5M) ETH spin-off</li>
        <li>Supervised M.Sc./B.Sc. students across biomaterials, cell culture, and biofabrication</li>
        <li>Member of European Society for Biomaterials (ESB)</li>
        <li>Peer reviewer for international journals</li>
      </ul>
    `
  },

  skills: {
    title: '⚙️ Skills & Tools',
    html: `
      <h3>Key Skills & Laboratory Tools</h3>
      <h4>Dynamic Biomaterials</h4>
      <p>Chemical modification of biopolymers, adaptive biomaterials, tissue integration, cell invasion</p>
      <h4>Biofabrication</h4>
      <p>Injectable hydrogels, 3D bioprinting, extrusion-based systems, scaffold design</p>
      <h4>Drug Delivery & Bioactivity</h4>
      <p>Ion release strategies, local delivery of biological cues, SBF assays</p>
      <h4>In Vitro Models</h4>
      <p>Osteoblast/endothelial cell culture, ALP, mineralization, tube formation assays</p>
      <h4>Scientific Leadership</h4>
      <p>Grant writing, patent development, interdisciplinary collaboration</p>
      <h4 style="margin-top:24px">Laboratory & Characterization Tools</h4>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">
        <span class="detail-tag">SEM / TEM / EDS</span>
        <span class="detail-tag">XRD / FTIR / TGA-DSC</span>
        <span class="detail-tag">Rheometer (Anton Paar)</span>
        <span class="detail-tag">3D Bioprinter (extrusion)</span>
        <span class="detail-tag">Electrospinning</span>
        <span class="detail-tag">ICP-OES (ion release)</span>
        <span class="detail-tag">Cell culture (osteoblasts, endothelial)</span>
        <span class="detail-tag">Fluorescence & confocal microscopy</span>
      </div>
    `
  },

  education: {
    title: '🎓 Education',
    html: `
      <h3>Education</h3>
      <ul>
        <li>
          <strong>Ph.D. — Materials Science (Biofabrication / Musculoskeletal Regeneration)</strong><br/>
          UFSC Federal University, 2022–2025, Florianópolis, Brazil<br/>
          <em>Research stays: ETH/Empa, Switzerland; UMinho, Portugal</em><br/>
          <span class="detail-tag">Swiss Gov. Excellence Scholarship</span>
          <span class="detail-tag">CAPES Print International Scholarship</span>
        </li>
        <li>
          <strong>M.S. — Materials Science</strong><br/>
          UFSC Federal University, 2015–2017, Florianópolis, Brazil<br/>
          <span class="detail-tag">CAPES Award — Top class 9.7/10</span>
        </li>
        <li>
          <strong>M.S. — Industrial Engineering</strong><br/>
          EPF – Polytechnique Féminine, 2014–2015, Paris, France<br/>
          <span class="detail-tag">BRAFITEC Award — Concept A+</span>
        </li>
        <li>
          <strong>B.S. — Materials Engineering</strong><br/>
          UFSC Federal University, 2012–2017, Florianópolis, Brazil<br/>
          <span class="detail-tag">Top 5%</span>
        </li>
      </ul>
    `
  },

  conferences: {
    title: '🎤 Conference Presentations',
    html: `
      <h3>Conference Presentations</h3>
      <ul>
        <li><strong>33rd ESB Annual Conference</strong> — Davos, Switzerland (2023)<br/>Oral presentation at European Society for Biomaterials</li>
        <li><strong>67th Brazilian Ceramics Congress</strong> (2023)<br/>Oral presentation</li>
        <li><strong>XVIII SBPMat</strong> (2019)<br/>Oral presentation at Brazilian MRS Meeting</li>
      </ul>
      <h4>Activities</h4>
      <ul>
        <li>Oral presenter at <strong>&gt;10 international conferences</strong></li>
        <li>Peer reviewer for international journals</li>
        <li>Member of <strong>European Society for Biomaterials (ESB)</strong></li>
      </ul>
    `
  }
};

// ─── DOM Ready ───
document.addEventListener('DOMContentLoaded', () => {

  // ─── Navbar scroll effect ───
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // ─── Mobile hamburger ───
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  // ─── Animate on scroll (Intersection Observer) ───
  const animateEls = document.querySelectorAll('[data-animate]');
  const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Set bar-fill target widths
        entry.target.querySelectorAll('.bar-fill').forEach(bar => {
          const w = bar.style.width.replace(' !important', '');
          bar.style.setProperty('--target-width', w);
          requestAnimationFrame(() => {
            bar.style.width = w;
          });
        });
      }
    });
  }, observerOptions);
  animateEls.forEach(el => observer.observe(el));

  // Timeline items
  const tlItems = document.querySelectorAll('.tl-item');
  const tlObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.2 });
  tlItems.forEach(item => tlObserver.observe(item));

  // ─── Interactive Explore Hex Grid ───
  const hexItems = document.querySelectorAll('.hex-item');
  const detailPanel = document.getElementById('detail-panel');
  const detailContent = document.getElementById('detail-content');
  const detailClose = document.getElementById('detail-close');

  hexItems.forEach(item => {
    item.addEventListener('click', () => {
      const topic = item.dataset.topic;
      const data = topicData[topic];
      if (!data) return;

      // Toggle active state
      hexItems.forEach(h => h.classList.remove('active'));
      item.classList.add('active');

      // Fill panel
      detailContent.innerHTML = data.html;
      detailPanel.classList.remove('hidden');
      // Re-trigger animation
      detailPanel.style.animation = 'none';
      detailPanel.offsetHeight; // reflow
      detailPanel.style.animation = '';

      // Smooth scroll to panel
      setTimeout(() => {
        detailPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);
    });
  });

  detailClose.addEventListener('click', () => {
    detailPanel.classList.add('hidden');
    hexItems.forEach(h => h.classList.remove('active'));
  });

  // ─── Active nav link on scroll ───
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollY >= top && scrollY < top + height);
      }
    });
  });

  // ─── Language bars: store target widths ───
  document.querySelectorAll('.bar-fill').forEach(bar => {
    const style = bar.getAttribute('style');
    const match = style && style.match(/width:\s*([\d.]+%)/);
    if (match) {
      bar.dataset.targetWidth = match[1];
      bar.style.width = '0%';
    }
  });
});
