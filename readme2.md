NextJS : the react framework for the web
frontend+Backend in same folder structure     ,     supports file based routing
it extends react with additional features
Built in routing (file based routing)
SSR-csr
Preformance
SEO-Search Engine Optimization
API routes


library=toolset,helps in one task
framework=full structure

in nextjs page.tsx runs so if we create about then we have to make page.tsk there also to run it 
this is dynamic routing

<Prisma : ORM-Object Relational Mapper for NodeJS and TS
It acts as a bridge between DB and code 
can use any DB without knowing all the languages it give us a common language or code>

for authentication we are using clerk 

<Middlewere: milte hua jana>
in NodeJS we only have to use middlewere.ts

Layout page:

for sign in  we create a folder then create [[...sign-in]] folder and inside it create page.tsx
this is known as dynamic nested routing

<cache all dynamic segment>[...name] in here if we create user folder and add CADS then if we try to access the \user folder here we got error as we have to create a page.tsx inside user folder other than [...user] 

<Optional cache all dynamic segment>[[...name]]  here if we create user folderthen add any OCADS and try to go to \user we can access it
here we do not have to create page.tsx in user folder but still can access \user


<
in terminal to install nextJS : npx create-next-app@latest
>


<tRPC : typescript Remote Procedural Call>

Next.js supports server actions which is kind of

npx prisma studio -- it will show the database

In Next.js we have two types of components:-
   1. Server Component (by default)-for DB query,no interaction,fetching,no window access
   2. Client component-events calling,interactions,hooks,no direct access of DB


Assignment
1. rrouting and advance routing
2. api route handlers and server acton
3. client and server side components
4. routing related hooks in nextjs app router
5. revalidatepath and revalidatetag
6. types of pages (page.loading,error,not-found,layout,middleware)   