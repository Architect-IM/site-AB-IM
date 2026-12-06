"use client";
import { sitePath } from "@/lib/site-path";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { services } from "@/lib/services";

export function Services() {
  return (
    <div className="service-groups">
      {services.map((group) => (
        <section className="service-group" id={group.id} key={group.id}>
          <div className="service-heading">
            <span className="service-number">{group.number}</span>
            <h3>{group.title}</h3>
            {group.description ? <p>{group.description}</p> : null}
          </div>
          {group.prose || group.links ? (
            <div className="service-prose">
              {group.prose ? <p>{group.prose}</p> : null}
              {group.more ? <p>{group.more}</p> : null}
              {group.links ? (
                <ul className="service-links">
                  {group.links.map((link) => (
                    <li key={link.href}><a href={sitePath(link.href)}>{link.title}</a></li>
                  ))}
                </ul>
              ) : null}
              {group.href ? <a href={sitePath(group.href)}>Подробнее</a> : null}
            </div>
          ) : (
            <Accordion className="service-accordion" type="multiple">
              {group.items?.map(([name, text, slug]) => (
                <AccordionItem className="service-item" key={name} value={String(slug)}>
                  <AccordionTrigger className="service-trigger">{name}</AccordionTrigger>
                  <AccordionContent className="service-copy">
                    <p>{text}</p>
                    <a href={sitePath(`/bureau/uslugi/${slug}`)}>Подробнее</a>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </section>
      ))}
    </div>
  );
}
