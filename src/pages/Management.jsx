import React from 'react'
import { site } from '../config/siteConfig'
import { PageHero, Reveal } from '../components/ui'
import { AnchorNav, Block, CardGrid, DataTable } from '../components/blocks'
import { TEAM, TEAM_GROUPS, SMC, ADMIN_TEAM } from '../data/aboutData'
import { TeamGrid } from '../components/TeamCards'

const NAV = [
  { id: 'management', label: 'Directors & Secretary' },
  { id: 'academic', label: 'Academic Leadership' },
  { id: 'team-administration', label: 'Administration Team' },
  { id: 'smc', label: 'School Management Committee' },
  { id: 'administration', label: 'School Administration' },
]

export default function Management() {
  return (
    <>
      <PageHero title="Management & Committee" text={`The people who govern and administer ${site.name}.`} />
      <AnchorNav items={NAV} />
      {TEAM_GROUPS.map((g, i) => (
        <Block
          key={g.id}
          id={g.id === 'administration' ? 'team-administration' : g.id}
          title={g.title}
          text={g.text}
          tone={i % 2 ? 'slate' : 'white'}
        >
          <TeamGrid members={TEAM.filter((t) => t.group === g.id)} />
        </Block>
      ))}
      <Block id="smc" title="School Management Committee" text="Parents, teachers and management working together for the school." tone="slate">
        <DataTable head={SMC.head} rows={SMC.rows} />
      </Block>
      <Block id="administration" title="School offices" text="Offices that keep the school running smoothly.">
        <CardGrid items={ADMIN_TEAM} cols={4} />
      </Block>
    </>
  )
}
