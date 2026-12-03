import { HomeProjectVisual } from "@/components/landing/HomeProjectVisual";
import { GROCERY } from "@/lib/content";
import { HOME_PROJECTS, type HomeProject } from "@/lib/home-projects";

export function HomeSelectedWork() {
  return (
    <section id="work" className="zv-selected-work" aria-labelledby="zv-work-heading">
      <div className="zv-container">
        <h2 id="zv-work-heading" className="zv-section-title">
          Selected work.
        </h2>
      </div>

      <div className="zv-work-list">
        {HOME_PROJECTS.map((project: HomeProject) => (
          <article className="zv-work-item" key={project.key}>
            <div className="zv-container zv-work-item-grid">
              <div className="zv-work-copy">
                <div>
                  <div className="zv-work-heading">
                    <h3>{project.name}.</h3>
                    <p>{project.headline}</p>
                  </div>

                  <dl className="zv-work-facts">
                    {project.facts.map((fact, index) => (
                      <div key={`${project.key}-${fact.label}-${fact.value}`}>
                        <span className={`zv-fact-mark zv-fact-mark-${index + 1}`} aria-hidden>
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <dt>{fact.label}</dt>
                          <dd>{fact.value}</dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                </div>

                {project.workHref && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={project.workHref} className="zv-outline-button zv-work-card-link">
                      Visit {project.name} <span aria-hidden>→</span>
                    </a>
                    {project.key === "zebite" && GROCERY.store.googlePlay && (
                      <a
                        href={GROCERY.store.googlePlay}
                        target="_blank"
                        rel="noreferrer"
                        className="zv-outline-button zv-work-store-link"
                      >
                        Get it on Google Play <span aria-hidden>↗</span>
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div
                className="zv-work-visual"
                style={{ aspectRatio: project.heroMedia?.landscapeAspectRatio }}
              >
                <HomeProjectVisual project={project} useHeroMedia heroMediaOrientation="landscape" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
