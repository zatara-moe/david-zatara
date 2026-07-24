---
kind: 'case-study'
title: 'When Customer Service and Inventory Are the Same Problem'
description: 'A medical supply company treated slow support and frequent stockouts as two separate failures. They shared a root cause: nobody could see stock state at the moment a customer asked about it.'
pubDate: 2020-03-15
authors: ['david-zatara']
tags: ['operations', 'e-commerce', 'healthcare', 'automation']
sector: 'Medical e-commerce'
outcome: 'Response time 24h to 2h, stockouts 30% to 5%, operating costs down 30%.'
dataType: client-anonymized
limitations: 'Figures are drawn from the engagement''s own before/after reporting over a roughly twelve-month window. There was no control group and no attempt to isolate the effect of individual changes from one another, or from ordinary growth over the same period. Treat these as the operator''s measured outcome, not a controlled result.'
toc: true
---

## The situation

A medical supply distributor selling consumables and durable equipment to
small clinics and individual practitioners. Order volume had roughly doubled
over two years without a corresponding change in how orders were handled. The
support inbox and the warehouse were run by separate teams who shared a
spreadsheet and very little else.

## The problem

Two complaints arrived at the same time, from different directions.

Support was slow. Average first response to a customer inquiry was around
24 hours. The team was not idle; they were spending most of their day on
questions that had the same handful of answers. Where is my order, is this item
in stock, does this ship to my state.

Separately, the warehouse was running out of things. Roughly 30% of SKUs hit
zero at some point in a given quarter, usually the fast-moving consumables that
customers reordered on a schedule.

Leadership treated these as two problems and proposed two hires: another support
rep and another inventory clerk.

## What was done

The first step was to sit with the support queue and classify a month of
tickets by what the customer actually wanted to know. That produced an
uncomfortable finding: a majority of inquiries were requests for information
the company already had, but which was not visible to the person being asked.
A rep answering "is this in stock" was opening a spreadsheet that the warehouse
updated at the end of each day. By the time a customer asked, the number was
already stale.

That reframed both problems as one. Slow responses and stockouts were the same
failure viewed from two ends: stock state was not observable in real time by
anyone who needed to act on it.

The work that followed:

- **Instrumented the stock data.** Connected the warehouse system so that stock
  levels were readable at the moment of the query rather than reconstructed from
  the previous evening's export.
- **Automated the repeatable answers.** Order status, stock availability, and
  shipping eligibility were routed to an automated response drawing on live
  data. These were the categories where a correct answer required no judgment.
- **Routed everything else to a human, faster.** Removing the volume of routine
  queries meant the genuinely complex questions — substitutions, regulatory
  questions, bulk pricing — reached a person quickly.
- **Added reorder triggers.** With consumption visible, slow-moving and
  fast-moving SKUs could be given different reorder points instead of a single
  blanket rule.
- **Trained the team on the exception cases**, which were now the majority of
  what they handled.

Notably, neither of the proposed hires was made.

## The result

Measured against the twelve months prior:

- Average first response time fell from about 24 hours to roughly 2 hours.
- Stockout rate fell from around 30% to about 5%.
- Operating costs decreased by approximately 30%, mostly from headcount not
  added and from a reduction in expedited restocking.

The support team's composition of work changed more than its size. Time
previously spent retrieving information moved to handling the cases that
actually needed a person.

## What I would flag

The automation was the visible part of this project and it is the part that
gets talked about. It was not the part that mattered. Automating a lookup
against stale data would have produced fast, confident, wrong answers — which
is worse than a slow correct one, particularly in a medical supply context
where a practitioner may be making a substitution decision.

The sequencing mattered: make the data trustworthy, then make it fast. Reversing
those two steps is a common and expensive mistake.

The second thing worth flagging is that the original request was for two
hires. Both were reasonable readings of the symptom. Neither would have fixed
the cause, and both would have permanently increased the cost of running a
process that did not need to exist in that form.
