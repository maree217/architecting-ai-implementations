# Copilot Control System - Procedural Guide

**Extracted from 10 videos in the Digital Deep Dive: Copilot Control System playlist**

This guide focuses on GUI instructions, step-by-step procedures, and key configurations for implementing Copilot controls.

## Video Summary Overview

### 1. Build enterprise-scale agents securely

**Content Length:** 25,048 words

**Key Procedures & Instructions:**
- I'm your host FA Bugo and I'm excited to hop in to the next session
- excited to hop in to the next session
- excited to hop in to the next session
- And in this session, we're going to explore how Microsoft Copilot going to explore how Microsoft Copilot going to explore how Microsoft Copilot Studio, Agent Builder, and the Power Studio, Agent Builder, and the Power Studio, Agent Builder, and the Power Platform Admin Center help to build Platform Admin Center help to build Platform Admin Center help to build agents responsibly and securely
- And we're also going to learn how to manage we're also going to learn how to manage we're also going to learn how to manage data access, enforce compliance, and data access, enforce compliance, and data access, enforce compliance, and mitigate risk while driving innovation mitigate risk while driving innovation mitigate risk while driving innovation in your enterprise
- first, Mick Furlin, an session
- first, Mick Furlin, an session
- first, Mick Furlin, an engineering program manager specializing engineering program manager specializing engineering program manager specializing in secure agent development and in secure agent development and in secure agent development and enterprisegrade AI deployment, and Betsy enterprisegrade AI deployment, and Betsy enterprisegrade AI deployment, and Betsy Lenerys, a product marketing manager on Lenerys, a product marketing manager on Lenerys, a product marketing manager on our security and AI team
- Over to you, our security and AI team
- Over to you, our security and AI team

**Security & Governance:**
- Building agents at scale requires Building agents at scale requires Building agents at scale requires creativity, but it also demands a secure creativity, but it also demands a secure creativity, but it also demands a secure foundation
- And in this session, we're going to explore how Microsoft Copilot going to explore how Microsoft Copilot going to explore how Microsoft Copilot Studio, Agent Builder, and the Power Studio, Agent Builder, and the Power Studio, Agent Builder, and the Power Platform Admin Center help to build Platform Admin Center help to build Platform Admin Center help to build agents responsibly and securely
- And agents responsibly and securely

**Agent Management:**
- Welcome back to the co-pilot control system digital deep the co-pilot control system digital deep the co-pilot control system digital deep dive
- So quickly, I'm a product manager at Microsoft
- So I I'm a product manager at Microsoft

**Configuration Steps:**
- And when we talk about governing those environments in about governing those environments in about governing those environments in bulk, what we mean is that we are bulk, what we mean is that we are bulk, what we mean is that we are allowing you to apply settings and allowing you to apply settings and allowing you to apply settings and policies at scale on all of those policies at scale on all of those policies at scale on all of those environments and be able to stamp those environments and be able to stamp those environments and be able to stamp those settings and policies
- So practically settings and policies
- So practically settings and policies

**Monitoring & Analytics:**
- So considerations being internal versus external use and how that relates versus external use and how that relates versus external use and how that relates to authentication, how we can prevent to authentication, how we can prevent to authentication, how we can prevent oversharing, how we can apply those oversharing, how we can apply those oversharing, how we can apply those concepts in a way that we can easily concepts in a way that we can easily concepts in a way that we can easily apply those as we scale the adoption of apply those as we scale the adoption of apply those as we scale the adoption of agents across the company and a few more agents across the company and a few more agents across the company and a few more things
- what impact that has on the experience of a maker building in experience of a maker building in experience of a maker building in copilot studio and then also what is the copilot studio and then also what is the copilot studio and then also what is the experience for a user interacting with experience for a user interacting with experience for a user interacting with that agent
- So as you think about adopting a lot of these concepts always adopting a lot of these concepts always adopting a lot of these concepts always think about those different personas and think about those different personas and think about those different personas and what is the impact of what you'll set up what is the impact of what you'll set up what is the impact of what you'll set up on those different individuals

**Best Practices:**
- But on the other hand, I should have the ability to build agents should have the ability to build agents should have the ability to build agents that will help me be much more that will help me be much more that will help me be much more productive and maybe not just me but me productive and maybe not just me but me productive and maybe not just me but me and my team
- And as I mentioned before, we have mentioned before, we have mentioned before, we have recommendations on what is the best next recommendations on what is the best next recommendations on what is the best next step, right
- As reflected by the score increase that we would get when acting increase that we would get when acting increase that we would get when acting upon those recommendations

---

### 2. Copilot agent management and controls

**Content Length:** 23,264 words

**Key Procedures & Instructions:**
- I hope you're ready to dive back in and explore how we are dive back in and explore how we are dive back in and explore how we are working to empower IT admins and working to empower IT admins and working to empower IT admins and security leaders with an integrated security leaders with an integrated security leaders with an integrated system of controls to secure, manage, system of controls to secure, manage, system of controls to secure, manage, and measure co-pilot and agent usage and measure co-pilot and agent usage and measure co-pilot and agent usage across the enterprise
- Today we have a packed agenda for you covering topics packed agenda for you covering topics packed agenda for you covering topics like life cycle management controls, like life cycle management controls, like life cycle management controls, measuring and reporting AI impact and measuring and reporting AI impact and measuring and reporting AI impact and driving sustained adoption with proven driving sustained adoption with proven driving sustained adoption with proven user enablement strategies
- Our first user enablement strategies
- Our first user enablement strategies
- Our first session is going to dive into co-pilot session is going to dive into co-pilot session is going to dive into co-pilot agent and management controls
- In this session, we'll explore how the CCS session, we'll explore how the CCS session, we'll explore how the CCS system enables it to stage rollouts, system enables it to stage rollouts, system enables it to stage rollouts, manage pay as you go costs, and govern manage pay as you go costs, and govern manage pay as you go costs, and govern agents through the new agents and agents through the new agents and agents through the new agents and connectors page
- , as this is the first session of the second day, I the first session of the second day, I the first session of the second day, I thought we would just get back into a thought we would just get back into a thought we would just get back into a bit of a recap around the co-pilot bit of a recap around the co-pilot bit of a recap around the co-pilot control system for those of you that may control system for those of you that may control system for those of you that may have not seen any of yesterday's have not seen any of yesterday's have not seen any of yesterday's session
- , first, security and governance
- Your first, security and governance
- Your first, security and governance

**Security & Governance:**
- I hope you're ready to dive back in and explore how we are dive back in and explore how we are dive back in and explore how we are working to empower IT admins and working to empower IT admins and working to empower IT admins and security leaders with an integrated security leaders with an integrated security leaders with an integrated system of controls to secure, manage, system of controls to secure, manage, system of controls to secure, manage, and measure co-pilot and agent usage and measure co-pilot and agent usage and measure co-pilot and agent usage across the enterprise
- James Bell, a product marketing leader focused on co-pilot marketing leader focused on co-pilot marketing leader focused on co-pilot agent life cycle management and admin agent life cycle management and admin agent life cycle management and admin experiences and Ganesha Krishna Murdy, experiences and Ganesha Krishna Murdy, experiences and Ganesha Krishna Murdy, an engineering expert in scalable agent an engineering expert in scalable agent an engineering expert in scalable agent deployment and governance
- Over to you deployment and governance

**Agent Management:**
- Welcome back to day two of the co-pilot Welcome back to day two of the co-pilot Welcome back to day two of the co-pilot control system digital deep dive
- My control system digital deep dive
- My control system digital deep dive

**Configuration Steps:**
- Our first user enablement strategies
- Our first user enablement strategies
- You'll hear us talking about these simple retrieval talking about these simple retrieval talking about these simple retrieval based agents that you can use based agents that you can use based agents that you can use information available to them from information available to them from information available to them from Copilot and your Microsoft 365 tenant

**Monitoring & Analytics:**
- You're going to walk away with actionable insights and away with actionable insights and away with actionable insights and best practices for managing agent life best practices for managing agent life best practices for managing agent life cycle and aligning usage with business cycle and aligning usage with business cycle and aligning usage with business needs
- This helps you understand and reporting
- This helps you understand and reporting

**Best Practices:**
- so you should be able to see process
- so you should be able to see process
- so you should be able to see you know what sort of certifications you know what sort of certifications you know what sort of certifications that might have been done by the that might have been done by the that might have been done by the creator the agent creator themselves creator the agent creator themselves creator the agent creator themselves and other rich metadata that will give and other rich metadata that will give and other rich metadata that will give you the confidence to be able to you the confidence to be able to you the confidence to be able to decide what you want to do with those decide what you want to do with those decide what you want to do with those agents

---

### 3. Empower Copilot Studio makers with management controls

**Content Length:** 28,395 words

**Key Procedures & Instructions:**
- Hi everyone, welcome back for our second Hi everyone, welcome back for our second Hi everyone, welcome back for our second session of day two of our co-pilot session of day two of our co-pilot session of day two of our co-pilot control system digital deep dive
- You're going to learn how to use the Power Platform admin center to use the Power Platform admin center to use the Power Platform admin center to govern development at scale, manage govern development at scale, manage govern development at scale, manage usage capacity, and align billing and usage capacity, and align billing and usage capacity, and align billing and usage policies with business units
- We'll also explore how to enable secure We'll also explore how to enable secure We'll also explore how to enable secure maker development while maintaining maker development while maintaining maker development while maintaining visibility and control across your visibility and control across your visibility and control across your environment
- Amiia Patra an engineering leader focused on scalable engineering leader focused on scalable engineering leader focused on scalable governance solutions for cop studio and governance solutions for cop studio and governance solutions for cop studio and power platform environments and Aisha power platform environments and Aisha power platform environments and Aisha Hassan a product strategist with Hassan a product strategist with Hassan a product strategist with expertise in maker enablement and expertise in maker enablement and expertise in maker enablement and enterprisegrade life cycle management
- we'll do a quick introduction and then we'll do a quick introduction and then we'll do a quick introduction and then we'll dive deeper into a case study with we'll dive deeper into a case study with we'll dive deeper into a case study with Aisha on how Microsoft has been Aisha on how Microsoft has been Aisha on how Microsoft has been implementing adoption of agents in our implementing adoption of agents in our implementing adoption of agents in our company inside our company and then company inside our company and then company inside our company and then we'll talk a little bit more about how we'll talk a little bit more about how we'll talk a little bit more about how you can bootstrap and get started in you can bootstrap and get started in you can bootstrap and get started in your journey and we'll finish with your journey and we'll finish with your journey and we'll finish with Amiia who will take us deeper into Amiia who will take us deeper into Amiia who will take us deeper into how you do cost management so not just how you do cost management so not just how you do cost management so not just risk management today
- So this is the co-pilot control system and today the co-pilot control system and today the co-pilot control system and today we're going to focus on the middle we're going to focus on the middle we're going to focus on the middle pillar and we're going to touch a little pillar and we're going to touch a little pillar and we're going to touch a little bit about the third pillar
- So yesterday bit about the third pillar
- So yesterday bit about the third pillar
- So yesterday was all about securing and governing was all about securing and governing was all about securing and governing your agents in your environment and we your agents in your environment and we your agents in your environment and we went Mick went deeper into security went Mick went deeper into security went Mick went deeper into security and how to get into a baseline where and how to get into a baseline where and how to get into a baseline where CISOs and CIOS could sleep well at night CISOs and CIOS could sleep well at night CISOs and CIOS could sleep well at night while makers are building agents in while makers are building agents in while makers are building agents in your digital environment
- Today we're going to go and talk about more going to go and talk about more going to go and talk about more visibility and more control with a lot visibility and more control with a lot visibility and more control with a lot less effort than the capabilities that less effort than the capabilities that less effort than the capabilities that you get in the P platform admin center you get in the P platform admin center you get in the P platform admin center to govern your Microsoft copilot studio to govern your Microsoft copilot studio to govern your Microsoft copilot studio agents

**Security & Governance:**
- We'll also explore how to enable secure We'll also explore how to enable secure We'll also explore how to enable secure maker development while maintaining maker development while maintaining maker development while maintaining visibility and control across your visibility and control across your visibility and control across your environment
- Zohar Raz who leads the power platform governance team leads the power platform governance team leads the power platform governance team building governance solutions for agents building governance solutions for agents building governance solutions for agents apps and flows
- Amiia Patra an engineering leader focused on scalable engineering leader focused on scalable engineering leader focused on scalable governance solutions for cop studio and governance solutions for cop studio and governance solutions for cop studio and power platform environments and Aisha power platform environments and Aisha power platform environments and Aisha Hassan a product strategist with Hassan a product strategist with Hassan a product strategist with expertise in maker enablement and expertise in maker enablement and expertise in maker enablement and enterprisegrade life cycle management

**Agent Management:**
- Hi everyone, welcome back for our second Hi everyone, welcome back for our second Hi everyone, welcome back for our second session of day two of our co-pilot session of day two of our co-pilot session of day two of our co-pilot control system digital deep dive
- I'm control system digital deep dive
- I'm control system digital deep dive

**Configuration Steps:**
- and when you look at the maturity model, you could start the maturity model, you could start the maturity model, you could start thinking about where your organization thinking about where your organization thinking about where your organization is in this adoption journey all the way is in this adoption journey all the way is in this adoption journey all the way from the left where we see companies from the left where we see companies from the left where we see companies getting started either because they have getting started either because they have getting started either because they have a few teams starting to build dedicated a few teams starting to build dedicated a few teams starting to build dedicated agents that will go to the tenant agents that will go to the tenant agents that will go to the tenant catalog and serve the entire company catalog and serve the entire company catalog and serve the entire company and then maybe some initial and then maybe some initial and then maybe some initial enthusiasts that are starting to build enthusiasts that are starting to build enthusiasts that are starting to build agents and using the genai technology agents and using the genai technology agents and using the genai technology inside the company all the way to inside the company all the way to inside the company all the way to companies that are on the far right companies that are on the far right companies that are on the far right in the efficiency stage where you in the efficiency stage where you in the efficiency stage where you have a wellestablished center of have a wellestablished center of have a wellestablished center of enablement it is tightly involved in enablement it is tightly involved in enablement it is tightly involved in training coaching giving guidance and training coaching giving guidance and training coaching giving guidance and then there's the environment strategy or then there's the environment strategy or then there's the environment strategy or the zone strategy we'll talk about today the zone strategy we'll talk about today the zone strategy we'll talk about today where you know people could where you know people could where you know people could self-service without even reaching out self-service without even reaching out self-service without even reaching out to it and start building those agents to it and start building those agents to it and start building those agents and the moment they want to share it and the moment they want to share it and the moment they want to share it broadly then there's guidance and steps broadly then there's guidance and steps broadly then there's guidance and steps that they follow to make those agents that they follow to make those agents that they follow to make those agents available for other colleagues and available for other colleagues and available for other colleagues and there's no better segue than to there's no better segue than to there's no better segue than to demonstrate that with one of our demonstrate that with one of our demonstrate that with one of our early adapter companies which is our own early adapter companies which is our own early adapter companies which is our own Microsoft we also name it customer Microsoft we also name it customer Microsoft we also name it customer zero that is helping the product zero that is helping the product zero that is helping the product group build all the technology to allow group build all the technology to allow group build all the technology to allow us to govern at scale and for that I us to govern at scale and for that I us to govern at scale and for that I want to invite Aisha Hassan for a a want to invite Aisha Hassan for a a want to invite Aisha Hassan for a a quick fireside chat where I get to quick fireside chat where I get to quick fireside chat where I get to interview her on and let you all know interview her on and let you all know interview her on and let you all know how Microsoft is actually running our how Microsoft is actually running our how Microsoft is actually running our business
- so I am the power platform and co-pilot studio customer platform and co-pilot studio customer platform and co-pilot studio customer zero lead for our internal tenant at zero lead for our internal tenant at zero lead for our internal tenant at Microsoft
- So our tenant is Oh absolutely

**Monitoring & Analytics:**
- usage policies with business units
- usage policies with business units
- So talking about size, give us a sense of how big is size, give us a sense of how big is size, give us a sense of how big is Microsoft when it comes to low code Microsoft when it comes to low code Microsoft when it comes to low code adoption and apps, flows, agents

**Best Practices:**
- they should be access to day-to-day
- they should be access to day-to-day
- they should be able to build an agent to help them and able to build an agent to help them and able to build an agent to help them and then you want to make sure that when then you want to make sure that when then you want to make sure that when they build those things they're not they build those things they're not they build those things they're not putting the digital environment at risk putting the digital environment at risk putting the digital environment at risk so the CISOs and CIOS can actually so the CISOs and CIOS can actually so the CISOs and CIOS can actually feel protected and that none of the feel protected and that none of the feel protected and that none of the wrong things are happening in in your wrong things are happening in in your wrong things are happening in in your organization

---

### 4. Introduction to Copilot Control System

**Content Length:** 9,710 words

**Key Procedures & Instructions:**
- Whether you're just starting your Whether you're just starting your Whether you're just starting your co-pilot journey, or looking to scale co-pilot journey, or looking to scale co-pilot journey, or looking to scale with confidence, we've curated sessions with confidence, we've curated sessions with confidence, we've curated sessions that go deep into security and that go deep into security and that go deep into security and governance, agent life cycle, governance, agent life cycle, governance, agent life cycle, management, controls, measurement, and management, controls, measurement, and management, controls, measurement, and user enablement
- You're going to hear user enablement
- You're going to hear user enablement
- And throughout the event, we'll be sure And throughout the event, we'll be sure And throughout the event, we'll be sure to point you to resources, demos, and to point you to resources, demos, and to point you to resources, demos, and documentation so you can keep the documentation so you can keep the documentation so you can keep the momentum going within your organizations momentum going within your organizations momentum going within your organizations long after the sessions and the event long after the sessions and the event long after the sessions and the event wraps up
- And with that, I'm extremely excited to bring on that, I'm extremely excited to bring on that, I'm extremely excited to bring on Ben Summers, a security and governance Ben Summers, a security and governance Ben Summers, a security and governance product marketing leader who brings product marketing leader who brings product marketing leader who brings strategic insight into how Copilot and strategic insight into how Copilot and strategic insight into how Copilot and Microsoft are enabling secure, scalable Microsoft are enabling secure, scalable Microsoft are enabling secure, scalable AI adoption across the enterprise
- As you can you guys from Redmond
- As you can you guys from Redmond
- As you can see, I have my summer intern in the see, I have my summer intern in the see, I have my summer intern in the office behind me
- Let's jump into things here and start Let's jump into things here and start Let's jump into things here and start moving slides forward
- , if you look at the number that I'm , if you look at the number that I'm , if you look at the number that I'm showing on screen right now, it says showing on screen right now, it says showing on screen right now, it says that, you know, Gartner's telling us that, you know, Gartner's telling us that, you know, Gartner's telling us that seven out of 10 , respondents to that seven out of 10 , respondents to that seven out of 10 , respondents to their surveys are citing security and their surveys are citing security and their surveys are citing security and governance concerns amongst their governance concerns amongst their governance concerns amongst their biggest challenges

**Security & Governance:**
- My name is FA Bugo and I am a senior product marketing manager on the senior product marketing manager on the senior product marketing manager on the co-pilot control system team and I am co-pilot control system team and I am co-pilot control system team and I am excited to be your host for the next two excited to be your host for the next two excited to be your host for the next two days as we explore the co-pilot control days as we explore the co-pilot control days as we explore the co-pilot control system, a framework designed to help you system, a framework designed to help you system, a framework designed to help you secure data, manage co-pilot and agent secure data, manage co-pilot and agent secure data, manage co-pilot and agent experiences, and measure adoption and experiences, and measure adoption and experiences, and measure adoption and impact across your organization
- Whether you're just starting your Whether you're just starting your Whether you're just starting your co-pilot journey, or looking to scale co-pilot journey, or looking to scale co-pilot journey, or looking to scale with confidence, we've curated sessions with confidence, we've curated sessions with confidence, we've curated sessions that go deep into security and that go deep into security and that go deep into security and governance, agent life cycle, governance, agent life cycle, governance, agent life cycle, management, controls, measurement, and management, controls, measurement, and management, controls, measurement, and user enablement
- Today we're going to be kicking things Today we're going to be kicking things Today we're going to be kicking things off with a high-level introduction to off with a high-level introduction to off with a high-level introduction to the co-pilot control system, which is the co-pilot control system, which is the co-pilot control system, which is designed to help IT teams and admins and designed to help IT teams and admins and designed to help IT teams and admins and business leaders secure data, manage business leaders secure data, manage business leaders secure data, manage co-pilot and agent experiences, and make co-pilot and agent experiences, and make co-pilot and agent experiences, and make sure we're measuring adoption and sure we're measuring adoption and sure we're measuring adoption and impact

**Agent Management:**
- Good morning everyone and welcome to the Good morning everyone and welcome to the Good morning everyone and welcome to the co-pilot control system digital deep co-pilot control system digital deep co-pilot control system digital deep dive
- So get ready to take notes, ask questions, and most importantly, ask questions, and most importantly, ask questions, and most importantly, imagine what is possible when Copilot is imagine what is possible when Copilot is imagine what is possible when Copilot is deployed with clarity, control, and deployed with clarity, control, and deployed with clarity, control, and confidence
- This session that we're about to jump into is going to also walk you jump into is going to also walk you jump into is going to also walk you through the two-day agenda, highlighting through the two-day agenda, highlighting through the two-day agenda, highlighting key themes we're going to be discussing key themes we're going to be discussing key themes we're going to be discussing and ensuring that we're starting out on and ensuring that we're starting out on and ensuring that we're starting out on the right foot and setting the stage for the right foot and setting the stage for the right foot and setting the stage for what's ahead as we dive deep into the what's ahead as we dive deep into the what's ahead as we dive deep into the future of co-pilot control

**Configuration Steps:**
- You're going to hear user enablement
- You're going to hear user enablement
- So, there are a lot of other tenants

**Monitoring & Analytics:**
- Whether impact across your organization
- Whether impact across your organization
- You're going to hear from product marketing leaders, from product marketing leaders, from product marketing leaders, engineers, and adoption experts who are engineers, and adoption experts who are engineers, and adoption experts who are shaping the future of AI in the shaping the future of AI in the shaping the future of AI in the enterprise

**Best Practices:**
- Each session today is going to include practical guidance, real to include practical guidance, real to include practical guidance, real world examples, and live AMAs to help world examples, and live AMAs to help world examples, and live AMAs to help you apply what you learn in real time
- , and our solutions are of course compliant with HIPPA and a lot of course compliant with HIPPA and a lot of course compliant with HIPPA and a lot of other regulatory frameworks, not just of other regulatory frameworks, not just of other regulatory frameworks, not just in the United States, but globally in the United States, but globally in the United States, but globally around the world
- All of this is stuff that you really should invest your stuff that you really should invest your stuff that you really should invest your time in watching

---

### 5. Measure usage and impact of Copilot and agents

**Content Length:** 26,585 words

**Key Procedures & Instructions:**
- Additionally, you'll see the impact
- Additionally, you'll see the impact
- Additionally, you'll see the latest product experiences and learn how latest product experiences and learn how latest product experiences and learn how to turn insights into action to maximize to turn insights into action to maximize to turn insights into action to maximize the value of your AI investments
- Mike Walsh, an analytics lead focused on AI adoption measure adoption focused on AI adoption measure adoption focused on AI adoption measure adoption measurement metrics and reporting and measurement metrics and reporting and measurement metrics and reporting and Samar Burudy product marketing manager Samar Burudy product marketing manager Samar Burudy product marketing manager focused on co-pilot and agent management focused on co-pilot and agent management focused on co-pilot and agent management and measurement in the Microsoft 365 and measurement in the Microsoft 365 and measurement in the Microsoft 365 admin center
- Over to you Mike and admin center
- Over to you Mike and admin center
- And then we'll walk you Microsoft
- And then we'll walk you Microsoft
- And then we'll walk you through a demo of of the main surface through a demo of of the main surface through a demo of of the main surface areas and the reports that are available areas and the reports that are available areas and the reports that are available now to help you understand and track now to help you understand and track now to help you understand and track usage and productivity and ultimately usage and productivity and ultimately usage and productivity and ultimately ROI
- So, with that, let's get your questions

**Security & Governance:**
- One's around security, the other is One's around security, the other is One's around security, the other is around management
- We've built all of these reports within the Microsoft of these reports within the Microsoft of these reports within the Microsoft security trust boundary so that data is security trust boundary so that data is security trust boundary so that data is secure and private and compliant with secure and private and compliant with secure and private and compliant with the Microsoft standards
- These of course are anonymized by default to course are anonymized by default to course are anonymized by default to protect user privacy and depending on protect user privacy and depending on protect user privacy and depending on your privacy policy in your your privacy policy in your your privacy policy in your organization you can a global admin organization you can a global admin organization you can a global admin can come in and and you know can come in and and you know can come in and and you know deanonymize or or turn off the setting deanonymize or or turn off the setting deanonymize or or turn off the setting that conceals the the username

**Agent Management:**
- Well, Welcome back everyone and thank Well, Welcome back everyone and thank Well, Welcome back everyone and thank you for continuing your learning journey you for continuing your learning journey you for continuing your learning journey with the co-pilot control system team
- with the co-pilot control system team
- with the co-pilot control system team

**Configuration Steps:**
- Over to you Mike and admin center
- Over to you Mike and admin center
- And so a lot of these reports are And so a lot of these reports are And so a lot of these reports are geared more towards you know an geared more towards you know an geared more towards you know an operational perspective and that's operational perspective and that's operational perspective and that's focused on those those reports can be focused on those those reports can be focused on those those reports can be found in our admin centers

**Monitoring & Analytics:**
- In this session, we're going to talk In this session, we're going to talk In this session, we're going to talk about measuring the usage and the impact about measuring the usage and the impact about measuring the usage and the impact of co-pilot and agents
- To measure and of co-pilot and agents
- To measure and of co-pilot and agents

**Best Practices:**
- So, we have a framework here own
- So, we have a framework here own
- So, we have a framework here of a couple different survey questions of a couple different survey questions of a couple different survey questions to get employee feedback on how is to get employee feedback on how is to get employee feedback on how is co-pilot making them, you know, more co-pilot making them, you know, more co-pilot making them, you know, more productive, producing higher quality productive, producing higher quality productive, producing higher quality work outputs, ultimately, you know, work outputs, ultimately, you know, work outputs, ultimately, you know, doing things faster

---

### 6. Practical guidance for AI and collaboration adoption

**Content Length:** 25,959 words

**Key Procedures & Instructions:**
- I'm extremely excited to welcome Carowana Gatimu, the excited to welcome Carowana Gatimu, the excited to welcome Carowana Gatimu, the leader of the Microsoft 365 leader of the Microsoft 365 leader of the Microsoft 365 implementation framework and author of implementation framework and author of implementation framework and author of the user enablement courses on Microsoft the user enablement courses on Microsoft the user enablement courses on Microsoft Learn
- we have been here giving you all we have been here giving you all we have been here giving you all of the information that you need to make of the information that you need to make of the information that you need to make sure that you're managing your Microsoft sure that you're managing your Microsoft sure that you're managing your Microsoft 365 tenant and identity and data in safe 365 tenant and identity and data in safe 365 tenant and identity and data in safe and secure ways so that you can be and secure ways so that you can be and secure ways so that you can be confident to move forward with AI in confident to move forward with AI in confident to move forward with AI in your environment
- We have incredibly talented workforces and we need to make sure they workforces and we need to make sure they workforces and we need to make sure they get the most from using AI services in get the most from using AI services in get the most from using AI services in the organization
- So, I'm going to hop in today and talk to you about the hop in today and talk to you about the hop in today and talk to you about the human change element of driving AI human change element of driving AI human change element of driving AI readiness and the co-pilot control readiness and the co-pilot control readiness and the co-pilot control system because we have so many tools and system because we have so many tools and system because we have so many tools and things that are ready for you
- So, let's things that are ready for you
- So, let's things that are ready for you
- So, let's take a look
- We've tal now we're going to talk about human now we're going to talk about human now we're going to talk about human change
- My colleagues have been talking change
- My colleagues have been talking change

**Security & Governance:**
- we have been here giving you all we have been here giving you all we have been here giving you all of the information that you need to make of the information that you need to make of the information that you need to make sure that you're managing your Microsoft sure that you're managing your Microsoft sure that you're managing your Microsoft 365 tenant and identity and data in safe 365 tenant and identity and data in safe 365 tenant and identity and data in safe and secure ways so that you can be and secure ways so that you can be and secure ways so that you can be confident to move forward with AI in confident to move forward with AI in confident to move forward with AI in your environment
- And then of course you want to define And then of course you want to define And then of course you want to define your path in a secure way
- You want to your path in a secure way

**Agent Management:**
- Hi everyone, my name is FA Bugo, product Hi everyone, my name is FA Bugo, product Hi everyone, my name is FA Bugo, product marketing manager for Copilot control marketing manager for Copilot control marketing manager for Copilot control system and welcome back for our next system and welcome back for our next system and welcome back for our next session as part of the co-pilot control session as part of the co-pilot control session as part of the co-pilot control system digital deep dive
- Welcome to this co-pilot control system extravaganza
- control system extravaganza

**Configuration Steps:**
- I'm extremely excited to welcome Carowana Gatimu, the excited to welcome Carowana Gatimu, the excited to welcome Carowana Gatimu, the leader of the Microsoft 365 leader of the Microsoft 365 leader of the Microsoft 365 implementation framework and author of implementation framework and author of implementation framework and author of the user enablement courses on Microsoft the user enablement courses on Microsoft the user enablement courses on Microsoft Learn
- Now, as we focus on human change, it's important to note that, change, it's important to note that, change, it's important to note that, you know, user enablement programs, you know, user enablement programs, you know, user enablement programs, champion programs, the tools and the champion programs, the tools and the champion programs, the tools and the training that goes along with this training that goes along with this training that goes along with this implementation is absolutely critical to implementation is absolutely critical to implementation is absolutely critical to your success
- Those who invest in robust user enablement programs for continuous enablement programs for continuous enablement programs for continuous learning just have more success with learning just have more success with learning just have more success with their AI readiness

**Monitoring & Analytics:**
- Today in this session, we're going to provide session, we're going to provide session, we're going to provide practical guidance for AI and practical guidance for AI and practical guidance for AI and collaboration adoption
- Adoption is collaboration adoption
- Adoption is collaboration adoption

**Best Practices:**
- Grounded in the Microsoft 365 implement implementation Microsoft 365 implement implementation Microsoft 365 implement implementation framework and inspired by global framework and inspired by global framework and inspired by global customer success stories
- , content there and best practices
- , content there and best practices

---

### 7. Prevent data loss & insider risks with Microsoft Purview

**Content Length:** 26,696 words

**Key Procedures & Instructions:**
- I'm your host for this next session
- , and today right now next session
- , and today right now next session
- Erica Tol who is a Microsoft purview specialist with deep Microsoft purview specialist with deep Microsoft purview specialist with deep expertise in data security and expertise in data security and expertise in data security and governance and Jeremy Chapman someone governance and Jeremy Chapman someone governance and Jeremy Chapman someone who many of you might know the host of who many of you might know the host of who many of you might know the host of Microsoft Mechanics and a trusted voice Microsoft Mechanics and a trusted voice Microsoft Mechanics and a trusted voice in enterprise IT innovation
- how you can get visibility into those how you can get visibility into those how you can get visibility into those how you can then take protections to how you can then take protections to how you can then take protections to apply protections to co-pilot apply protections to co-pilot apply protections to co-pilot and then lastly now that you have and then lastly now that you have and then lastly now that you have deployed co-pilot how can you look for deployed co-pilot how can you look for deployed co-pilot how can you look for shadow AI and either allow or block it shadow AI and either allow or block it shadow AI and either allow or block it this is going to be a very demoheavy this is going to be a very demoheavy this is going to be a very demoheavy session we'd love to show off our session we'd love to show off our session we'd love to show off our tools and show you what it the tools and show you what it the tools and show you what it the possibilities are possibilities are possibilities are so with that let's start by talking a so with that let's start by talking a so with that let's start by talking a little bit about what are insider risks little bit about what are insider risks little bit about what are insider risks and what really is data loss in the and what really is data loss in the and what really is data loss in the context of co-pilot
- So first the most important thing to So first the most important thing to So first the most important thing to realize is these types of risk could realize is these types of risk could realize is these types of risk could occur with or without co-pilot right
- And then insider risk is occur occurs
- And then insider risk is occur occurs
- And then insider risk is when users misuse their authorized when users misuse their authorized when users misuse their authorized access to cause harm intentionally or access to cause harm intentionally or access to cause harm intentionally or unintentionally
- so first if you copilot agents is first if you copilot agents is first if you copilot agents is creating or any generative AI creates creating or any generative AI creates creating or any generative AI creates content and that content isn't protected content and that content isn't protected content and that content isn't protected by default

**Security & Governance:**
- Erica Tol who is a Microsoft purview specialist with deep Microsoft purview specialist with deep Microsoft purview specialist with deep expertise in data security and expertise in data security and expertise in data security and governance and Jeremy Chapman someone governance and Jeremy Chapman someone governance and Jeremy Chapman someone who many of you might know the host of who many of you might know the host of who many of you might know the host of Microsoft Mechanics and a trusted voice Microsoft Mechanics and a trusted voice Microsoft Mechanics and a trusted voice in enterprise IT innovation
- So getting visibility with So getting visibility with So getting visibility with specifically in Microsoft Purview data specifically in Microsoft Purview data specifically in Microsoft Purview data security posture management for AI
- security posture management for AI

**Agent Management:**
- Good morning, good afternoon, good Good morning, good afternoon, good Good morning, good afternoon, good evening wherever you are joining us evening wherever you are joining us evening wherever you are joining us today for the co-pilot control system today for the co-pilot control system today for the co-pilot control system digital deep dive
- And I'm excited for this session because we're going to this session because we're going to this session because we're going to explore how Microsoft 365 co-pilots and explore how Microsoft 365 co-pilots and explore how Microsoft 365 co-pilots and agents integrate with Purview to put you agents integrate with Purview to put you agents integrate with Purview to put you in control and to help you prevent that in control and to help you prevent that in control and to help you prevent that data loss and mitigate insider risks
- how you can get visibility into those how you can get visibility into those how you can get visibility into those how you can then take protections to how you can then take protections to how you can then take protections to apply protections to co-pilot apply protections to co-pilot apply protections to co-pilot and then lastly now that you have and then lastly now that you have and then lastly now that you have deployed co-pilot how can you look for deployed co-pilot how can you look for deployed co-pilot how can you look for shadow AI and either allow or block it shadow AI and either allow or block it shadow AI and either allow or block it this is going to be a very demoheavy this is going to be a very demoheavy this is going to be a very demoheavy session we'd love to show off our session we'd love to show off our session we'd love to show off our tools and show you what it the tools and show you what it the tools and show you what it the possibilities are possibilities are possibilities are so with that let's start by talking a so with that let's start by talking a so with that let's start by talking a little bit about what are insider risks little bit about what are insider risks little bit about what are insider risks and what really is data loss in the and what really is data loss in the and what really is data loss in the context of co-pilot

**Configuration Steps:**
- So if you haven't seen this before, it's a portal similar to this before, it's a portal similar to this before, it's a portal similar to maybe your SharePoint admin center or maybe your SharePoint admin center or maybe your SharePoint admin center or your co-pilot admin area
- should be available in your tenant should be available in your tenant should be available in your tenant today where you can start looking at today where you can start looking at today where you can start looking at trends by different types of AI in your trends by different types of AI in your trends by different types of AI in your organization
- And I think even leveraging some of the conditional leveraging some of the conditional leveraging some of the conditional access policies and settings that you access policies and settings that you access policies and settings that you had created for other reasons so you're had created for other reasons so you're had created for other reasons so you're not having to do that rework

**Monitoring & Analytics:**
- Thank you for taking time out of your day to explore time out of your day to explore time out of your day to explore with our team this system for with our team this system for with our team this system for governing, measuring, securing and governing, measuring, securing and governing, measuring, securing and reporting on AI usage within your reporting on AI usage within your reporting on AI usage within your organization
- so as a highle overview, we're going to look at some of the we're going to look at some of the we're going to look at some of the reports that are available for reports that are available for reports that are available for co-pilot and for agents and what types co-pilot and for agents and what types co-pilot and for agents and what types of risks that shows you
- So what we're doing is here on the what we're doing is here on the what we're doing is here on the reports page you can see information reports page you can see information reports page you can see information about how co-pilot in agents are being about how co-pilot in agents are being about how co-pilot in agents are being used in your organization

**Best Practices:**
- So is that user in our case was it John the person that's case was it John the person that's case was it John the person that's internal that needs to do payment internal that needs to do payment internal that needs to do payment processing or was it Grace who was the processing or was it Grace who was the processing or was it Grace who was the vendor who should not be doing payment vendor who should not be doing payment vendor who should not be doing payment information
- it stays in a location that you trust it stays in a location that you trust it stays in a location that you trust that's within your boundary and that you that's within your boundary and that you that's within your boundary and that you can do whatever you can in terms of a can do whatever you can in terms of a can do whatever you can in terms of a you know fostering that itself and b you know fostering that itself and b you know fostering that itself and b educating users when when it makes sense educating users when when it makes sense educating users when when it makes sense to do so like we saw in the deepseek to do so like we saw in the deepseek to do so like we saw in the deepseek example where we can actually put example where we can actually put example where we can actually put messages that say you shouldn't be doing messages that say you shouldn't be doing messages that say you shouldn't be doing this
- The other cool thing with the with the purview cool thing with the with the purview cool thing with the with the purview triage agents is that if you see triage agents is that if you see triage agents is that if you see something that isn't quite right in something that isn't quite right in something that isn't quite right in terms of its the AI's assessment of terms of its the AI's assessment of terms of its the AI's assessment of those alerts, you can continually add those alerts, you can continually add those alerts, you can continually add more instructions to it to say like more instructions to it to say like more instructions to it to say like ignore these types like I see that ignore these types like I see that ignore these types like I see that payment information was sent let's say payment information was sent let's say payment information was sent let's say to an external party but you can say to an external party but you can say to an external party but you can say well this is actually our payment well this is actually our payment well this is actually our payment processing company so it should have processing company so it should have processing company so it should have been sent to that party

---

### 8. Secure Microsoft 365 Copilot and agents

**Content Length:** 25,963 words

**Key Procedures & Instructions:**
- You'll learn how to prevent oversharing You'll learn how to prevent oversharing You'll learn how to prevent oversharing and co-pilot with SAM and Purview and and co-pilot with SAM and Purview and and co-pilot with SAM and Purview and how to address risks like broken how to address risks like broken how to address risks like broken permission inheritance and mismanage permission inheritance and mismanage permission inheritance and mismanage domain groups
- We'll also cover immediate steps that you can take to immediate steps that you can take to immediate steps that you can take to secure co-pilot, enhance visibility into secure co-pilot, enhance visibility into secure co-pilot, enhance visibility into security gaps, and reduce data exposure security gaps, and reduce data exposure security gaps, and reduce data exposure so you can confidently scale AI across so you can confidently scale AI across so you can confidently scale AI across your organization
- I would like to introduce our speakers, Sophie C, a Microsoft Purview speakers, Sophie C, a Microsoft Purview speakers, Sophie C, a Microsoft Purview security and compliance expert focused security and compliance expert focused security and compliance expert focused on data protection and governance, and on data protection and governance, and on data protection and governance, and Dave Minis, technical lead with deep Dave Minis, technical lead with deep Dave Minis, technical lead with deep experience in Microsoft 365 governance experience in Microsoft 365 governance experience in Microsoft 365 governance and secure deployment strategies
- , Sophie, Sophie, do you want to do a quick hello and then we can want to do a quick hello and then we can want to do a quick hello and then we can get going
- Well, let's jump Perfect
- Well, let's jump Perfect
- Well, let's jump right in and get going with all the right in and get going with all the right in and get going with all the exciting stuff
- We have quite a few you know things to show you a few you know things to show you a few you know things to show you there and then we'll take some time there and then we'll take some time there and then we'll take some time towards the end for Q&amp;A of course
- So a really quick summary before we really jump into the whole before we really jump into the whole before we really jump into the whole thing as far as you know opportunity thing as far as you know opportunity thing as far as you know opportunity you know opportunities that we have you know opportunities that we have you know opportunities that we have around access right so over the around access right so over the around access right so over the last several years we've we've seen last several years we've we've seen last several years we've we've seen quite a quite a bit of content quite a quite a bit of content quite a quite a bit of content brought into sharepoint one brought into sharepoint one brought into sharepoint one drive and actually across Microsoft 365 drive and actually across Microsoft 365 drive and actually across Microsoft 365 we have billions of documents that we have billions of documents that we have billions of documents that are coming in every day and access are coming in every day and access are coming in every day and access you know you know making sure you know you know making sure you know you know making sure that the roles that are kind of that the roles that are kind of that the roles that are kind of or or the access that you have to or or the access that you have to or or the access that you have to specific content is maintained specific content is maintained specific content is maintained properly
- So access inappropriate properly

**Security & Governance:**
- Thank you for joining us for this Thank you for joining us for this Thank you for joining us for this session where we're we're going to session where we're we're going to session where we're we're going to discuss how we secure Microsoft 365 discuss how we secure Microsoft 365 discuss how we secure Microsoft 365 copilot and agents and we're going to be copilot and agents and we're going to be copilot and agents and we're going to be sharing practical steps for addressing sharing practical steps for addressing sharing practical steps for addressing oversharing concerns with SharePoint oversharing concerns with SharePoint oversharing concerns with SharePoint advanced management and purview
- You'll learn how to prevent oversharing You'll learn how to prevent oversharing You'll learn how to prevent oversharing and co-pilot with SAM and Purview and and co-pilot with SAM and Purview and and co-pilot with SAM and Purview and how to address risks like broken how to address risks like broken how to address risks like broken permission inheritance and mismanage permission inheritance and mismanage permission inheritance and mismanage domain groups
- We'll also cover immediate steps that you can take to immediate steps that you can take to immediate steps that you can take to secure co-pilot, enhance visibility into secure co-pilot, enhance visibility into secure co-pilot, enhance visibility into security gaps, and reduce data exposure security gaps, and reduce data exposure security gaps, and reduce data exposure so you can confidently scale AI across so you can confidently scale AI across so you can confidently scale AI across your organization

**Agent Management:**
- I'm your host for today and I'm also a senior product marketing manager also a senior product marketing manager also a senior product marketing manager on the co-pilot control system team
- on the co-pilot control system team
- on the co-pilot control system team

**Configuration Steps:**
- sharing setting option to everyone sharing setting option to everyone sharing setting option to everyone obviously that's another thing that obviously that's another thing that obviously that's another thing that makes it really easy to share
- And the second part of that is that a copilot really looks that is that a copilot really looks that is that a copilot really looks at all the and reasons over all the at all the and reasons over all the at all the and reasons over all the content that your tenant has
- So if it content that your tenant has

**Monitoring & Analytics:**
- so we'll we'll kind of bring bring out we'll we'll kind of bring bring out we'll we'll kind of bring bring out like how how we're kind of handling that like how how we're kind of handling that like how how we're kind of handling that as part of the reporting we have
- as part of the reporting we have
- as part of the reporting we have

**Best Practices:**
- So if you have access to things that you should not have access things that you should not have access things that you should not have access to then copilot also you know it would to then copilot also you know it would to then copilot also you know it would not really know the difference
- And with that, , let's jump right into the framework, , let's jump right into the framework, , let's jump right into the framework, , really quick to, , this is the , really quick to, , this is the , really quick to, , this is the kind of a framework framework, , , kind of a framework framework, , , kind of a framework framework, , , Sophie and I have been working on, , Sophie and I have been working on, , Sophie and I have been working on, , to help, , simplify, , the kind of to help, , simplify, , the kind of to help, , simplify, , the kind of the 10,000 foot view of the processes the 10,000 foot view of the processes the 10,000 foot view of the processes that we see a lot of customers that are that we see a lot of customers that are that we see a lot of customers that are successful use
- So what we have decided to do is allow the admin to have decided to do is allow the admin to have decided to do is allow the admin to delegate the decision of whether delegate the decision of whether delegate the decision of whether our our CD should be applied or not our our CD should be applied or not our our CD should be applied or not right

---

### 9. Understanding Microsoft 365 Copilot web search controls

**Content Length:** 10,559 words

**Key Procedures & Instructions:**
- Alex Posen who leads the co-pilot control system product co-pilot control system product co-pilot control system product marketing team and security and marketing team and security and marketing team and security and governance for co-pilot and Sahel Parek governance for co-pilot and Sahel Parek governance for co-pilot and Sahel Parek product lead and co-pilot driving web product lead and co-pilot driving web product lead and co-pilot driving web search handling and control search handling and control search handling and control improvements
- Yes, I'm a principal product lead at Yes, I'm a principal product lead at Yes, I'm a principal product lead at Copilot and I work closely with Alex on Copilot and I work closely with Alex on Copilot and I work closely with Alex on getting you know controls and improving getting you know controls and improving getting you know controls and improving web search handling for our users
- Now, let's kick off with the place
- Now, let's kick off with the place
- Now, let's kick off with the first slide in our presentation
- As as first slide in our presentation
- As as first slide in our presentation
- As as we've mentioned before, we'll go through we've mentioned before, we'll go through we've mentioned before, we'll go through the controls, how you can apply them, the controls, how you can apply them, the controls, how you can apply them, and how you can use them for your and how you can use them for your and how you can use them for your organization
- Now, this session is part of our Copilot control system 2-day of our Copilot control system 2-day of our Copilot control system 2-day digital event, and this particular topic digital event, and this particular topic digital event, and this particular topic sits within the security and governance sits within the security and governance sits within the security and governance pillar
- So, as we go to the next slide, what what I want you to understand is what what I want you to understand is what what I want you to understand is three things

**Security & Governance:**
- At the same time, it raises important questions time, it raises important questions time, it raises important questions around governance
- In this session, around governance
- In this session, around governance

**Agent Management:**
- Hi everyone and welcome to our next Hi everyone and welcome to our next Hi everyone and welcome to our next session as a part of the co-pilot session as a part of the co-pilot session as a part of the co-pilot control system digital deep dive
- I'm FA control system digital deep dive
- I'm FA control system digital deep dive

**Configuration Steps:**
- Over here as you can see we ask copilot what's Seattle's newest ask copilot what's Seattle's newest ask copilot what's Seattle's newest professional hockey team and with web professional hockey team and with web professional hockey team and with web search enabled you know copilot returned search enabled you know copilot returned search enabled you know copilot returned the correct you know current answer you the correct you know current answer you the correct you know current answer you know which is PWHL Seattle part of the know which is PWHL Seattle part of the know which is PWHL Seattle part of the professionals women hockey league it professionals women hockey league it professionals women hockey league it also included details like player also included details like player also included details like player signings and the team's launch timeline signings and the team's launch timeline signings and the team's launch timeline because it could pull realtime data from because it could pull realtime data from because it could pull realtime data from Bing now moving along let's take a look Bing now moving along let's take a look Bing now moving along let's take a look at the same example but where web search at the same example but where web search at the same example but where web search was turned off here
- You know when web search is enabled you know building on the example enabled you know building on the example enabled you know building on the example which we had in the previous slides you which we had in the previous slides you which we had in the previous slides you can see that copilot not only grounds can see that copilot not only grounds can see that copilot not only grounds its responses in real time web data it its responses in real time web data it its responses in real time web data it also shows you exactly what web query also shows you exactly what web query also shows you exactly what web query was sent to Bing and where that was sent to Bing and where that was sent to Bing and where that information came from
- The identifiers such as user identifier and identifiers such as user identifier and identifiers such as user identifier and tenant identifier are removed when we tenant identifier are removed when we tenant identifier are removed when we create that query

**Monitoring & Analytics:**
- Let's imagine that we're doing a little Let's imagine that we're doing a little Let's imagine that we're doing a little bit of M&amp;A activity or M&amp;A work in bit of M&amp;A activity or M&amp;A work in bit of M&amp;A activity or M&amp;A work in our organization and we're asking our organization and we're asking our organization and we're asking co-pilot that we'd like help with a co-pilot that we'd like help with a co-pilot that we'd like help with a summary report on financial information summary report on financial information summary report on financial information about company a fictitious company about company a fictitious company about company a fictitious company called paper

**Best Practices:**
- Users should be able to know what web Users should be able to know what web Users should be able to know what web search queries have been created so they search queries have been created so they search queries have been created so they can learn from it and administrators can learn from it and administrators can learn from it and administrators need the ability to audit those queries

---

### 10. What’s next for your Copilot Control System journey

**Content Length:** 5,321 words

**Key Procedures & Instructions:**
- I hope that everyone ha has come to this point that everyone ha has come to this point that everyone ha has come to this point having gained valuable insights and having gained valuable insights and having gained valuable insights and practical value on how you can drive and practical value on how you can drive and practical value on how you can drive and define your organization's AI adoption define your organization's AI adoption define your organization's AI adoption enablement and implementation in the enablement and implementation in the enablement and implementation in the era of AI
- And it's my privilege to close out this it's my privilege to close out this it's my privilege to close out this digital deep dive
- It's the beginning of what's next in your journey
- This what's next in your journey
- This what's next in your journey
- Whether you're just starting your Whether you're just starting your Whether you're just starting your journey or whether you're scaling, we're journey or whether you're scaling, we're journey or whether you're scaling, we're going to recap the key takeaways and going to recap the key takeaways and going to recap the key takeaways and highlight how you can keep the highlight how you can keep the highlight how you can keep the conversation going
- Customers want and they need controls as they navigate they need controls as they navigate they need controls as they navigate complex elements like security, complex elements like security, complex elements like security, governance, compliance and privacy
- As we see on the screen here, according to our research, 71% according to our research, 71% according to our research, 71% of customers site security and of customers site security and of customers site security and governance concerns among their biggest governance concerns among their biggest governance concerns among their biggest challenges
- First, we secure your data practically
- First, we secure your data practically

**Security & Governance:**
- Customers want and they need controls as they navigate they need controls as they navigate they need controls as they navigate complex elements like security, complex elements like security, complex elements like security, governance, compliance and privacy
- governance, compliance and privacy
- governance, compliance and privacy

**Agent Management:**
- Wow, what a journey it's been during this co-pilot journey it's been during this co-pilot journey it's been during this co-pilot control system digital deep dive
- I hope control system digital deep dive
- I hope control system digital deep dive

**Configuration Steps:**
- I hope that everyone ha has come to this point that everyone ha has come to this point that everyone ha has come to this point having gained valuable insights and having gained valuable insights and having gained valuable insights and practical value on how you can drive and practical value on how you can drive and practical value on how you can drive and define your organization's AI adoption define your organization's AI adoption define your organization's AI adoption enablement and implementation in the enablement and implementation in the enablement and implementation in the era of AI
- data isolation between tenants
- data isolation between tenants

**Monitoring & Analytics:**
- from securing data and managing agent sprawl to enabling managing agent sprawl to enabling managing agent sprawl to enabling makers, measuring impact, and ultimately makers, measuring impact, and ultimately makers, measuring impact, and ultimately empowering everyday users
- And third, measurement and reporting
- And third, measurement and reporting

---

