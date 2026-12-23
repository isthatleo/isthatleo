import fs from 'node:fs/promises';
import path from 'node:path';

const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.log('GITHUB_TOKEN is not set; skipping live fetch. The renderer will mark fallback values as Sample data.');
  process.exit(0);
}
const config = JSON.parse(await fs.readFile(new URL('./config.json', import.meta.url), 'utf8'));
const query = \`query Profile($login: String!) {
  user(login: $login) {
    followers { totalCount }
    contributionsCollection {
      totalCommitContributions totalPullRequestContributions totalIssueContributions
      contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
    }
    repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC, orderBy: {field: UPDATED_AT, direction: DESC}) {
      totalCount nodes {
        name url description stargazerCount primaryLanguage { name color }
        languages(first: 10, orderBy: {field: SIZE, direction: DESC}) { edges { size node { name color } } }
      }
    }
  }
  pullRequests: search(query: "author:isthatleo type:pr", type: ISSUE, first: 1) { issueCount }
  issues: search(query: "author:isthatleo type:issue", type: ISSUE, first: 1) { issueCount }
}\`;
const response = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: {Authorization: \`Bearer \${token}\`, 'Content-Type':'application/json', 'User-Agent':'isthatleo-profile-cards'},
  body: JSON.stringify({query, variables:{login:config.username}})
});
if (!response.ok) throw new Error(\`GitHub GraphQL returned \${response.status}: \${await response.text()}\`);
const payload = await response.json();
if (payload.errors?.length) throw new Error(payload.errors.map(x=>x.message).join('; '));
const user = payload.data.user;
const repos = user.repositories.nodes;
const languages = new Map();
for (const repo of repos) for (const edge of repo.languages.edges) {
  const item = languages.get(edge.node.name) ?? {name:edge.node.name,color:edge.node.color,size:0};
  item.size += edge.size; languages.set(edge.node.name,item);
}
const days = user.contributionsCollection.contributionCalendar.weeks.flatMap(w=>w.contributionDays);
let longest={length:0,start:null,end:null}, run=0, start=null;
for (const day of days) {
  if (day.contributionCount>0) { if (!run) start=day.date; run++; if(run>longest.length) longest={length:run,start,end:day.date}; }
  else run=0;
}
let cursor=days.length-1;
const today=new Date().toISOString().slice(0,10);
if(days[cursor]?.date===today && days[cursor]?.contributionCount===0) cursor--;
let current=0;
while(cursor>=0 && days[cursor].contributionCount>0){current++;cursor--;}
const currentStart=current?days[cursor+1]?.date??null:null;
const currentEnd=current?days[cursor+current]?.date??null:null;
const result={
  fetchedAt:new Date().toISOString(),username:config.username,followers:user.followers.totalCount,
  contributions:user.contributionsCollection.contributionCalendar,
  stats:{commits:user.contributionsCollection.totalCommitContributions,prs:user.contributionsCollection.totalPullRequestContributions,issues:user.contributionsCollection.totalIssueContributions,stars:repos.reduce((n,r)=>n+r.stargazerCount,0),repos:user.repositories.totalCount},
  streaks:{current,currentStart,currentEnd,longest:longest.length,longestStart:longest.start,longestEnd:longest.end},
  languages:[...languages.values()].sort((a,b)=>b.size-a.size).slice(0,8),
  repositories:repos.map(r=>({name:r.name,url:r.url,description:r.description,stars:r.stargazerCount,language:r.primaryLanguage?.name??'Other'}))
};
await fs.mkdir('profile/data',{recursive:true});
await fs.writeFile('profile/data/github.json',JSON.stringify(result,null,2)+'\n');
console.log('Saved live GitHub data.');
