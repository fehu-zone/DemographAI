# Project Overview

> *(Optional Banner / GIF Placeholder)*  
> You can place your project banner or GIF here.

This project is a data collection and analysis platform that periodically retrieves global population data and provides users with both raw demographic metrics and an AI-generated analytical summary.  
A background worker automatically collects and processes data every **6 hours**, ensuring that the information displayed remains up to date.

Users can select any supported country and instantly view its core demographic indicators along with a concise AI-powered interpretation.

---

## Key Features

- Automated data scraping and refreshing in 6-hour intervals  
- Structured demographic dataset for each selected country  
- AI-based population insights and simplified analysis  
- Modern and fast user interface built with Next.js  
- Persistent storage with PostgreSQL and Redis-backed job queues  
- Fully containerized deployment with Docker  

---

## Collected Population Fields

| Field Name | Description |
|------------|-------------|
| Country / Territory | Selected country or dependent region |
| 2025 Population | Latest estimated population |
| Annual Change (%) | Yearly population growth or decline rate |
| Net Change (People) | Absolute year-over-year population change |
| Net Migrants | Change due to international migration |
| Fertility Rate | Average number of births per woman |
| Median Age | Central age of the population distribution |

---

## Technologies Used

| Category | Technologies |
|----------|--------------|
| Frontend | Next.js 14+, shadcn/ui, TailwindCSS, TanStack Query |
| Worker | Node.js, Puppeteer (Stealth), Cheerio |
| Database & ORM | PostgreSQL, Prisma ORM |
| Queue System | Redis + BullMQ |
| Deployment | Docker containers (Next.js, Worker, PostgreSQL, Redis) |

---

## System Workflow Summary

1. The Worker service scrapes demographic data using Puppeteer with stealth mode enabled.  
2. Extracted HTML is parsed and converted to structured JSON using Cheerio.  
3. The cleaned dataset is written to PostgreSQL through Prisma.  
4. The frontend fetches data via TanStack Query and renders it to the user.  
5. An AI module produces a short, human-readable analysis based on updated population data.  

---




```mermaid
flowchart TD
    %% COLOR DEFINITIONS
    classDef dataBox fill:#ffffff,stroke:#3b82f6,stroke-width:2px,color:#1e40af
    classDef frontendBox fill:#ffffff,stroke:#8b5cf6,stroke-width:2px,color:#5b21b6
    classDef workerBox fill:#ffffff,stroke:#10b981,stroke-width:2px,color:#065f46
    classDef deployBox fill:#ffffff,stroke:#f59e0b,stroke-width:2px,color:#92400e
    classDef layerBorder fill:#f1f5f9,stroke:#94a3b8,stroke-width:2px
    
    %% TITLE
    T[System Architecture]
    style T fill:#3b82f6,stroke:#1e40af,stroke-width:2px,color:#ffffff
    
    %% 1) FRONTEND LAYER (TOP)
    subgraph Frontend[Frontend Layer]
        F1[Next.js 14+]
        F2[shadcn/ui + Tailwind]
        F3[TanStack Query]
    end
    class Frontend layerBorder
    class F1,F2,F3 frontendBox

    %% 2) DATA LAYER (MIDDLE LEFT)
    subgraph Data[Data Layer]
        D1[(PostgreSQL)]
        D2[Prisma ORM]
        D3[(Redis + BullMQ)]
    end
    class Data layerBorder
    class D1,D2,D3 dataBox

    %% 3) WORKER LAYER (MIDDLE RIGHT)
    subgraph Worker[Worker Layer]
        W1[Node.js Worker]
        W2[Puppeteer + Stealth]
        W3[Cheerio Parser]
    end
    class Worker layerBorder
    class W1,W2,W3 workerBox

    %% 4) DEPLOYMENT LAYER (BOTTOM)
    subgraph Deploy[Deployment]
        Deploy1[PostgreSQL Container]
        Deploy2[Redis Container]
        Deploy3[Next.js Container]
        Deploy4[Worker Container]
    end
    class Deploy layerBorder
    class Deploy1,Deploy2,Deploy3,Deploy4 deployBox

    %% MAIN FLOW
    T --> Frontend
    
    %% FRONTEND TO DATA
    F1 -->|"API Calls"| F3
    F3 -->|"Data Fetch"| D2
    F1 -->|"Queue Job"| D3
    
    %% DATA FLOW
    D2 -->|"Query/Write"| D1
    
    %% WORKER FLOW
    D3 -->|"Process Job"| W1
    W1 -->|"Control"| W2
    W2 -->|"Extract HTML"| W3
    W3 -->|"Save Data"| D2
    
    %% DEPLOYMENT MAPPING
    Deploy1 -.->|"Persists"| D1
    Deploy2 -.->|"Queues"| D3
    Deploy3 -.->|"Serves"| F1
    Deploy4 -.->|"Runs"| W1
```
