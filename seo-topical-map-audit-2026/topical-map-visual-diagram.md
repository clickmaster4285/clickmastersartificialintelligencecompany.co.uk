# Visual Topical Map

> ClickMasters Artificial Intelligence Company · SEO Topical Map Audit 2026 · Prepared 2 December 2026
> Evidence: crawl of http://localhost:3000 (124 URLs) cross-checked against the live site https://clickmastersartificialintelligencecompany.co.uk; repository source; competitor research dated 2026-12-02.
> Keyword metrics, rankings and Google index status are **NOT VERIFIED** (no keyword tool or Search Console access). Items marked **PROPOSED** do not exist.

Legend: solid purple border = existing indexable page; lilac = existing supporting resources; orange dashed = existing noindex placeholder; grey dashed = PROPOSED (does not exist). Thick links (===) are cross-topic relationships.

Rendered copies: `topical-map-visual-diagram.png` and `topical-map-visual-diagram.pdf` (master map plus all 14 topic diagrams).

## Master topical map

```mermaid
flowchart LR
  root(["ClickMasters<br/>main website"]):::root
  T1["<b>T1 Custom Software Development</b><br/>/services/custom-software-development<br/><small>3 cluster · 12 resources · 6 proposed</small>"]:::existing
  root --> T1
  T2["<b>T2 Artificial Intelligence Development</b><br/>/services/ai-development<br/><small>12 cluster · 1 placeholder · 9 resources · 10 proposed</small>"]:::existing
  root --> T2
  T3["<b>T3 Web Application Development</b><br/>/services/web-application-development<br/><small>0 cluster · 6 resources · 4 proposed</small>"]:::existing
  root --> T3
  T4["<b>T4 Mobile Application Development</b><br/>/services/mobile-app-development<br/><small>0 cluster · 4 resources · 3 proposed</small>"]:::existing
  root --> T4
  T5["<b>T5 SaaS and MVP Development</b><br/>/services/mvp-saas-development<br/><small>1 cluster · 8 resources · 2 proposed</small>"]:::existing
  root --> T5
  T6["<b>T6 Enterprise Cloud, DevOps and Architecture</b><br/>/services/cloud-devops<br/><small>3 cluster · 6 resources · 3 proposed</small>"]:::existing
  root --> T6
  T7["<b>T7 ERP, CRM and Business Systems</b><br/>/services/erp-crm-development<br/><small>3 cluster · 4 resources · 3 proposed</small>"]:::existing
  root --> T7
  T8["<b>T8 Industry-Specific Software</b><br/>/industries<br/><small>10 cluster · 2 resources · 0 proposed</small>"]:::existing
  root --> T8
  T9["<b>T9 Software Development Technologies</b><br/>/technologies<br/><small>7 cluster · 1 resources · 1 proposed</small>"]:::placeholder
  root --> T9
  T10["<b>T10 Developer Hiring</b><br/>/hire<br/><small>6 cluster · 0 resources · 0 proposed</small>"]:::existing
  root --> T10
  T11["<b>T11 Software Development Education</b><br/>/resources/guides<br/><small>5 cluster · 6 resources · 2 proposed</small>"]:::existing
  root --> T11
  T12["<b>T12 AI Education and Resources</b><br/>/resources/glossary<br/><small>2 cluster · 4 resources · 3 proposed</small>"]:::placeholder
  root --> T12
  T13["<b>T13 UK Location Coverage</b><br/>/locations<br/><small>0 cluster · 12 placeholder · 0 resources · 0 proposed</small>"]:::existing
  root --> T13
  T14["<b>T14 Company Expertise and Trust</b><br/>/about<br/><small>6 cluster · 1 placeholder · 0 resources · 0 proposed</small>"]:::existing
  root --> T14
  T2 === T12
  T1 === T3
  T1 === T5
  T3 === T4
  T7 === T8
  T9 === T10
  T6 === T9
  T14 === T1
  T14 === T2
  T11 === T12
  classDef root fill:#1a1a1a,color:#ffffff,font-weight:bold,stroke:#AF00E8,stroke-width:2px
  classDef existing fill:#ffffff,stroke:#7a1fa2,color:#1a1a1a
  classDef resource fill:#f3e8fb,stroke:#AF00E8,color:#1a1a1a
  classDef placeholder fill:#fff4e5,stroke:#d97706,color:#1a1a1a,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,color:#374151,stroke-dasharray: 6 4
```

## T1 Custom Software Development

```mermaid
flowchart LR
  n_services_custom_software_development["Custom Software Development<br/>/services/custom-software-development"]:::existing
  n_services_softwaredevelopment["Software Development<br/>/services/softwaredevelopment"]:::existing
  n_services_custom_software_development --> n_services_softwaredevelopment
  n_services_microservices_architecture["Microservices Architecture<br/>/services/microservices-architecture"]:::existing
  n_services_custom_software_development --> n_services_microservices_architecture
  n_services_database_design["Database Design<br/>/services/database-design"]:::existing
  n_services_custom_software_development --> n_services_database_design
  n_resources_case_studies_replace_spreadsheets_with_software["Replace Spreadsheets With Software"]:::resource
  n_services_custom_software_development <-.-> n_resources_case_studies_replace_spreadsheets_with_software
  n_resources_case_studies_document_management_system["Document Management System"]:::resource
  n_services_custom_software_development <-.-> n_resources_case_studies_document_management_system
  n_resources_guides_software_requirements_specification_guide["Software Requirements Specification Gui…"]:::resource
  n_services_custom_software_development <-.-> n_resources_guides_software_requirements_specification_guide
  n_resources_guides_monolith_vs_microservices["Monolith vs Microservices"]:::resource
  n_services_custom_software_development <-.-> n_resources_guides_monolith_vs_microservices
  n_resources_guides_postgresql_database_design["PostgreSQL Database Design"]:::resource
  n_services_custom_software_development <-.-> n_resources_guides_postgresql_database_design
  n_resources_free_tools_software_development_cost_calculator["Software Development Cost Calculator"]:::resource
  n_services_custom_software_development <-.-> n_resources_free_tools_software_development_cost_calculator
  n_resources_free_tools_software_requirements_generator["Software Requirements Generator"]:::resource
  n_services_custom_software_development <-.-> n_resources_free_tools_software_requirements_generator
  n_resources_free_tools_database_storage_estimator["Database Storage Estimator"]:::resource
  n_services_custom_software_development <-.-> n_resources_free_tools_database_storage_estimator
  n_resources_templates_software_requirements_specification_template["Software Requirements Specification Tem…"]:::resource
  n_services_custom_software_development <-.-> n_resources_templates_software_requirements_specification_template
  n_resources_templates_software_project_scope_document_template["Software Project Scope Document Template"]:::resource
  n_services_custom_software_development <-.-> n_resources_templates_software_project_scope_document_template
  n_resources_templates_software_architecture_document_template["Software Architecture Document Template"]:::resource
  n_services_custom_software_development <-.-> n_resources_templates_software_architecture_document_template
  n_resources_templates_test_case_and_defect_log_template["Test Case And Defect Log Template"]:::resource
  n_services_custom_software_development <-.-> n_resources_templates_test_case_and_defect_log_template
  n_resources_guides_custom_software_development_guide["PROPOSED: Custom Software Development Guide"]:::proposed
  n_services_custom_software_development -.-> n_resources_guides_custom_software_development_guide
  n_resources_guides_legacy_system_modernisation_guide["PROPOSED: Legacy System Modernisation Guide"]:::proposed
  n_services_custom_software_development -.-> n_resources_guides_legacy_system_modernisation_guide
  n_resources_guides_how_to_choose_a_software_development_company["PROPOSED: How To Choose A Software Development Co…"]:::proposed
  n_services_custom_software_development -.-> n_resources_guides_how_to_choose_a_software_development_company
  n_resources_guides_how_to_budget_a_software_project["PROPOSED: How To Budget A Software Project"]:::proposed
  n_services_custom_software_development -.-> n_resources_guides_how_to_budget_a_software_project
  n_resources_guides_build_vs_buy_software["PROPOSED: Build vs Buy Software"]:::proposed
  n_services_custom_software_development -.-> n_resources_guides_build_vs_buy_software
  n_resources_guides_software_development_life_cycle["PROPOSED: Software Development Life Cycle"]:::proposed
  n_services_custom_software_development -.-> n_resources_guides_software_development_life_cycle
  classDef existing fill:#ffffff,stroke:#7a1fa2
  classDef resource fill:#f3e8fb,stroke:#AF00E8
  classDef placeholder fill:#fff4e5,stroke:#d97706,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,stroke-dasharray: 6 4
```

## T2 Artificial Intelligence Development

```mermaid
flowchart LR
  n_services_ai_development["AI Development<br/>/services/ai-development"]:::existing
  n_services_aiservices["AI Services<br/>/services/aiservices"]:::existing
  n_services_ai_development --> n_services_aiservices
  n_services_custom_ai_development["Custom AI Development<br/>/services/custom-ai-development"]:::existing
  n_services_ai_development --> n_services_custom_ai_development
  n_services_rag_development["RAG Development<br/>/services/rag-development"]:::existing
  n_services_ai_development --> n_services_rag_development
  n_services_llm_development_fine_tuning["LLM Development Fine Tuning<br/>/services/llm-development-fine-tuning"]:::existing
  n_services_ai_development --> n_services_llm_development_fine_tuning
  n_services_ai_agent_development["AI Agent Development<br/>/services/ai-agent-development"]:::existing
  n_services_ai_development --> n_services_ai_agent_development
  n_services_generative_ai_development["Generative AI Development<br/>/services/generative-ai-development"]:::existing
  n_services_ai_development --> n_services_generative_ai_development
  n_services_ai_automation["AI Automation<br/>/services/ai-automation"]:::existing
  n_services_ai_development --> n_services_ai_automation
  n_services_machine_learning["Machine Learning<br/>/services/machine-learning"]:::existing
  n_services_ai_development --> n_services_machine_learning
  n_services_nlp_development["NLP Development<br/>/services/nlp-development"]:::existing
  n_services_ai_development --> n_services_nlp_development
  n_services_computer_vision_development["Computer Vision Development<br/>/services/computer-vision-development"]:::existing
  n_services_ai_development --> n_services_computer_vision_development
  n_services_predictive_analytics["Predictive Analytics<br/>/services/predictive-analytics"]:::existing
  n_services_ai_development --> n_services_predictive_analytics
  n_services_ai_consulting_strategy["AI Consulting Strategy<br/>/services/ai-consulting-strategy"]:::existing
  n_services_ai_development --> n_services_ai_consulting_strategy
  n_services_ai_chatbots["AI Chatbots<br/>/services/ai-chatbots"]:::placeholder
  n_services_ai_development --> n_services_ai_chatbots
  n_resources_case_studies_rag_internal_knowledge_assistant["RAG Internal Knowledge Assistant"]:::resource
  n_services_ai_development <-.-> n_resources_case_studies_rag_internal_knowledge_assistant
  n_resources_guides_how_to_build_a_rag_application["How To Build A RAG Application"]:::resource
  n_services_ai_development <-.-> n_resources_guides_how_to_build_a_rag_application
  n_resources_guides_how_to_prepare_for_ai_adoption["How To Prepare For AI Adoption"]:::resource
  n_services_ai_development <-.-> n_resources_guides_how_to_prepare_for_ai_adoption
  n_resources_free_tools_ai_roi_calculator["AI ROI Calculator"]:::resource
  n_services_ai_development <-.-> n_resources_free_tools_ai_roi_calculator
  n_resources_free_tools_ai_readiness_assessment["AI Readiness Assessment"]:::resource
  n_services_ai_development <-.-> n_resources_free_tools_ai_readiness_assessment
  n_resources_templates_ai_project_requirements_template["AI Project Requirements Template"]:::resource
  n_services_ai_development <-.-> n_resources_templates_ai_project_requirements_template
  n_resources_templates_ai_agent_specification_template["AI Agent Specification Template"]:::resource
  n_services_ai_development <-.-> n_resources_templates_ai_agent_specification_template
  n_resources_templates_rag_application_architecture_planning_template["RAG Application Architecture Planning T…"]:::resource
  n_services_ai_development <-.-> n_resources_templates_rag_application_architecture_planning_template
  n_resources_templates_ai_project_evaluation_checklist["AI Project Evaluation Checklist"]:::resource
  n_services_ai_development <-.-> n_resources_templates_ai_project_evaluation_checklist
  n_resources_guides_how_to_build_ai_agents["PROPOSED: How To Build AI Agents"]:::proposed
  n_services_ai_development -.-> n_resources_guides_how_to_build_ai_agents
  n_resources_guides_ai_agent_vs_chatbot_vs_automation["PROPOSED: AI Agent vs Chatbot vs Automation"]:::proposed
  n_services_ai_development -.-> n_resources_guides_ai_agent_vs_chatbot_vs_automation
  n_resources_guides_ai_development_cost_uk["PROPOSED: AI Development Cost UK"]:::proposed
  n_services_ai_development -.-> n_resources_guides_ai_development_cost_uk
  n_resources_guides_ai_governance_and_uk_gdpr["PROPOSED: AI Governance And UK GDPR"]:::proposed
  n_services_ai_development -.-> n_resources_guides_ai_governance_and_uk_gdpr
  n_resources_guides_ai_chatbot_development_guide["PROPOSED: AI Chatbot Development Guide"]:::proposed
  n_services_ai_development -.-> n_resources_guides_ai_chatbot_development_guide
  n_resources_guides_llm_integration_guide["PROPOSED: LLM Integration Guide"]:::proposed
  n_services_ai_development -.-> n_resources_guides_llm_integration_guide
  n_resources_guides_ai_automation_implementation_guide["PROPOSED: AI Automation Implementation Guide"]:::proposed
  n_services_ai_development -.-> n_resources_guides_ai_automation_implementation_guide
  n_resources_guides_machine_learning_project_lifecycle["PROPOSED: Machine Learning Project Lifecycle"]:::proposed
  n_services_ai_development -.-> n_resources_guides_machine_learning_project_lifecycle
  n_resources_case_studies_ai_invoice_processing["PROPOSED: AI Invoice Processing"]:::proposed
  n_services_ai_development -.-> n_resources_case_studies_ai_invoice_processing
  n_resources_case_studies_ai_customer_service_chatbot["PROPOSED: AI Customer Service Chatbot"]:::proposed
  n_services_ai_development -.-> n_resources_case_studies_ai_customer_service_chatbot
  classDef existing fill:#ffffff,stroke:#7a1fa2
  classDef resource fill:#f3e8fb,stroke:#AF00E8
  classDef placeholder fill:#fff4e5,stroke:#d97706,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,stroke-dasharray: 6 4
```

## T3 Web Application Development

```mermaid
flowchart LR
  n_services_web_application_development["Web Application Development<br/>/services/web-application-development"]:::existing
  n_resources_case_studies_customer_portal_development["Customer Portal Development"]:::resource
  n_services_web_application_development <-.-> n_resources_case_studies_customer_portal_development
  n_resources_case_studies_replace_spreadsheets_with_software["Replace Spreadsheets With Software"]:::resource
  n_services_web_application_development <-.-> n_resources_case_studies_replace_spreadsheets_with_software
  n_resources_guides_rest_api_design_guide["REST API Design Guide"]:::resource
  n_services_web_application_development <-.-> n_resources_guides_rest_api_design_guide
  n_resources_free_tools_api_integration_checker["API Integration Checker"]:::resource
  n_services_web_application_development <-.-> n_resources_free_tools_api_integration_checker
  n_resources_free_tools_cloud_hosting_cost_planner["Cloud Hosting Cost Planner"]:::resource
  n_services_web_application_development <-.-> n_resources_free_tools_cloud_hosting_cost_planner
  n_resources_templates_api_documentation_template["API Documentation Template"]:::resource
  n_services_web_application_development <-.-> n_resources_templates_api_documentation_template
  n_resources_guides_web_application_development_guide["PROPOSED: Web Application Development Guide"]:::proposed
  n_services_web_application_development -.-> n_resources_guides_web_application_development_guide
  n_resources_guides_web_application_security_guide["PROPOSED: Web Application Security Guide"]:::proposed
  n_services_web_application_development -.-> n_resources_guides_web_application_security_guide
  n_resources_guides_progressive_web_app_guide["PROPOSED: Progressive Web App Guide"]:::proposed
  n_services_web_application_development -.-> n_resources_guides_progressive_web_app_guide
  n_resources_guides_frontend_vs_backend["PROPOSED: Frontend vs Backend"]:::proposed
  n_services_web_application_development -.-> n_resources_guides_frontend_vs_backend
  classDef existing fill:#ffffff,stroke:#7a1fa2
  classDef resource fill:#f3e8fb,stroke:#AF00E8
  classDef placeholder fill:#fff4e5,stroke:#d97706,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,stroke-dasharray: 6 4
```

## T4 Mobile Application Development

```mermaid
flowchart LR
  n_services_mobile_app_development["Mobile App Development<br/>/services/mobile-app-development"]:::existing
  n_resources_case_studies_offline_inspection_app["Offline Inspection App"]:::resource
  n_services_mobile_app_development <-.-> n_resources_case_studies_offline_inspection_app
  n_resources_guides_how_to_publish_an_app["How To Publish An App"]:::resource
  n_services_mobile_app_development <-.-> n_resources_guides_how_to_publish_an_app
  n_resources_free_tools_mobile_app_cost_calculator["Mobile App Cost Calculator"]:::resource
  n_services_mobile_app_development <-.-> n_resources_free_tools_mobile_app_cost_calculator
  n_resources_templates_product_launch_checklist["Product Launch Checklist"]:::resource
  n_services_mobile_app_development <-.-> n_resources_templates_product_launch_checklist
  n_resources_guides_mobile_app_development_guide["PROPOSED: Mobile App Development Guide"]:::proposed
  n_services_mobile_app_development -.-> n_resources_guides_mobile_app_development_guide
  n_resources_guides_mobile_app_testing_guide["PROPOSED: Mobile App Testing Guide"]:::proposed
  n_services_mobile_app_development -.-> n_resources_guides_mobile_app_testing_guide
  n_resources_guides_mobile_app_security_guide["PROPOSED: Mobile App Security Guide"]:::proposed
  n_services_mobile_app_development -.-> n_resources_guides_mobile_app_security_guide
  classDef existing fill:#ffffff,stroke:#7a1fa2
  classDef resource fill:#f3e8fb,stroke:#AF00E8
  classDef placeholder fill:#fff4e5,stroke:#d97706,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,stroke-dasharray: 6 4
```

## T5 SaaS and MVP Development

```mermaid
flowchart LR
  n_services_mvp_saas_development["MVP SaaS Development<br/>/services/mvp-saas-development"]:::existing
  n_industries_enterprise_saas["Enterprise SaaS<br/>/industries/enterprise-saas"]:::existing
  n_services_mvp_saas_development --> n_industries_enterprise_saas
  n_resources_case_studies_multi_tenant_saas_architecture["Multi Tenant SaaS Architecture"]:::resource
  n_services_mvp_saas_development <-.-> n_resources_case_studies_multi_tenant_saas_architecture
  n_resources_guides_how_to_build_a_saas_mvp["How To Build A SaaS MVP"]:::resource
  n_services_mvp_saas_development <-.-> n_resources_guides_how_to_build_a_saas_mvp
  n_resources_free_tools_mrr_arr_calculator["MRR ARR Calculator"]:::resource
  n_services_mvp_saas_development <-.-> n_resources_free_tools_mrr_arr_calculator
  n_resources_free_tools_saas_pricing_calculator["SaaS Pricing Calculator"]:::resource
  n_services_mvp_saas_development <-.-> n_resources_free_tools_saas_pricing_calculator
  n_resources_templates_mvp_development_planning_template["MVP Development Planning Template"]:::resource
  n_services_mvp_saas_development <-.-> n_resources_templates_mvp_development_planning_template
  n_resources_templates_feature_prioritisation_rice_template["Feature Prioritisation RICE Template"]:::resource
  n_services_mvp_saas_development <-.-> n_resources_templates_feature_prioritisation_rice_template
  n_resources_templates_product_roadmap_template["Product Roadmap Template"]:::resource
  n_services_mvp_saas_development <-.-> n_resources_templates_product_roadmap_template
  n_resources_templates_user_persona_template["User Persona Template"]:::resource
  n_services_mvp_saas_development <-.-> n_resources_templates_user_persona_template
  n_resources_guides_saas_product_development_guide["PROPOSED: SaaS Product Development Guide"]:::proposed
  n_services_mvp_saas_development -.-> n_resources_guides_saas_product_development_guide
  n_resources_guides_saas_security_guide["PROPOSED: SaaS Security Guide"]:::proposed
  n_services_mvp_saas_development -.-> n_resources_guides_saas_security_guide
  classDef existing fill:#ffffff,stroke:#7a1fa2
  classDef resource fill:#f3e8fb,stroke:#AF00E8
  classDef placeholder fill:#fff4e5,stroke:#d97706,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,stroke-dasharray: 6 4
```

## T6 Enterprise Cloud, DevOps and Architecture

```mermaid
flowchart LR
  n_services_cloud_devops["Cloud DevOps<br/>/services/cloud-devops"]:::existing
  n_services_enterprise_cloud["Enterprise Cloud<br/>/services/enterprise-cloud"]:::existing
  n_services_cloud_devops --> n_services_enterprise_cloud
  n_services_database_design["Database Design<br/>/services/database-design"]:::existing
  n_services_cloud_devops --> n_services_database_design
  n_services_microservices_architecture["Microservices Architecture<br/>/services/microservices-architecture"]:::existing
  n_services_cloud_devops --> n_services_microservices_architecture
  n_resources_case_studies_on_premise_to_aws_migration["On Premise To AWS Migration"]:::resource
  n_services_cloud_devops <-.-> n_resources_case_studies_on_premise_to_aws_migration
  n_resources_guides_monolith_vs_microservices["Monolith vs Microservices"]:::resource
  n_services_cloud_devops <-.-> n_resources_guides_monolith_vs_microservices
  n_resources_guides_postgresql_database_design["PostgreSQL Database Design"]:::resource
  n_services_cloud_devops <-.-> n_resources_guides_postgresql_database_design
  n_resources_free_tools_cloud_hosting_cost_planner["Cloud Hosting Cost Planner"]:::resource
  n_services_cloud_devops <-.-> n_resources_free_tools_cloud_hosting_cost_planner
  n_resources_free_tools_database_storage_estimator["Database Storage Estimator"]:::resource
  n_services_cloud_devops <-.-> n_resources_free_tools_database_storage_estimator
  n_resources_templates_software_architecture_document_template["Software Architecture Document Template"]:::resource
  n_services_cloud_devops <-.-> n_resources_templates_software_architecture_document_template
  n_resources_guides_cloud_migration_plan["PROPOSED: Cloud Migration Plan"]:::proposed
  n_services_cloud_devops -.-> n_resources_guides_cloud_migration_plan
  n_resources_guides_devops_implementation_guide["PROPOSED: DevOps Implementation Guide"]:::proposed
  n_services_cloud_devops -.-> n_resources_guides_devops_implementation_guide
  n_resources_guides_mongodb_vs_postgresql["PROPOSED: Mongodb vs PostgreSQL"]:::proposed
  n_services_cloud_devops -.-> n_resources_guides_mongodb_vs_postgresql
  classDef existing fill:#ffffff,stroke:#7a1fa2
  classDef resource fill:#f3e8fb,stroke:#AF00E8
  classDef placeholder fill:#fff4e5,stroke:#d97706,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,stroke-dasharray: 6 4
```

## T7 ERP, CRM and Business Systems

```mermaid
flowchart LR
  n_services_erp_crm_development["ERP CRM Development<br/>/services/erp-crm-development"]:::existing
  n_solutions_erp_software["ERP Software<br/>/solutions/erp-software"]:::existing
  n_services_erp_crm_development --> n_solutions_erp_software
  n_solutions_crm_software["CRM Software<br/>/solutions/crm-software"]:::existing
  n_services_erp_crm_development --> n_solutions_crm_software
  n_solutions_inventory_management["Inventory Management<br/>/solutions/inventory-management"]:::existing
  n_services_erp_crm_development --> n_solutions_inventory_management
  n_resources_case_studies_replace_spreadsheets_with_software["Replace Spreadsheets With Software"]:::resource
  n_services_erp_crm_development <-.-> n_resources_case_studies_replace_spreadsheets_with_software
  n_resources_case_studies_customer_portal_development["Customer Portal Development"]:::resource
  n_services_erp_crm_development <-.-> n_resources_case_studies_customer_portal_development
  n_resources_free_tools_software_development_cost_calculator["Software Development Cost Calculator"]:::resource
  n_services_erp_crm_development <-.-> n_resources_free_tools_software_development_cost_calculator
  n_resources_templates_software_requirements_specification_template["Software Requirements Specification Tem…"]:::resource
  n_services_erp_crm_development <-.-> n_resources_templates_software_requirements_specification_template
  n_resources_guides_how_to_build_a_crm["PROPOSED: How To Build A CRM"]:::proposed
  n_services_erp_crm_development -.-> n_resources_guides_how_to_build_a_crm
  n_resources_guides_erp_implementation_guide["PROPOSED: ERP Implementation Guide"]:::proposed
  n_services_erp_crm_development -.-> n_resources_guides_erp_implementation_guide
  n_resources_guides_system_integration_guide["PROPOSED: System Integration Guide"]:::proposed
  n_services_erp_crm_development -.-> n_resources_guides_system_integration_guide
  classDef existing fill:#ffffff,stroke:#7a1fa2
  classDef resource fill:#f3e8fb,stroke:#AF00E8
  classDef placeholder fill:#fff4e5,stroke:#d97706,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,stroke-dasharray: 6 4
```

## T8 Industry-Specific Software

```mermaid
flowchart LR
  n_industries["Industries<br/>/industries"]:::existing
  n_industries_healthcare["Healthcare<br/>/industries/healthcare"]:::existing
  n_industries --> n_industries_healthcare
  n_industries_finance["Finance<br/>/industries/finance"]:::existing
  n_industries --> n_industries_finance
  n_industries_ecommerce["Ecommerce<br/>/industries/ecommerce"]:::existing
  n_industries --> n_industries_ecommerce
  n_industries_edtech["Edtech<br/>/industries/edtech"]:::existing
  n_industries --> n_industries_edtech
  n_industries_real_estate["Real Estate<br/>/industries/real-estate"]:::existing
  n_industries --> n_industries_real_estate
  n_industries_logistics["Logistics<br/>/industries/logistics"]:::existing
  n_industries --> n_industries_logistics
  n_industries_enterprise_saas["Enterprise SaaS<br/>/industries/enterprise-saas"]:::existing
  n_industries --> n_industries_enterprise_saas
  n_industries_manufacturing["Manufacturing<br/>/industries/manufacturing"]:::existing
  n_industries --> n_industries_manufacturing
  n_solutions_lms_development["LMS Development<br/>/solutions/lms-development"]:::existing
  n_industries --> n_solutions_lms_development
  n_solutions_fleet_management["Fleet Management<br/>/solutions/fleet-management"]:::existing
  n_industries --> n_solutions_fleet_management
  n_resources_case_studies_clinic_management_software["Clinic Management Software"]:::resource
  n_industries <-.-> n_resources_case_studies_clinic_management_software
  n_resources_case_studies_offline_inspection_app["Offline Inspection App"]:::resource
  n_industries <-.-> n_resources_case_studies_offline_inspection_app
  classDef existing fill:#ffffff,stroke:#7a1fa2
  classDef resource fill:#f3e8fb,stroke:#AF00E8
  classDef placeholder fill:#fff4e5,stroke:#d97706,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,stroke-dasharray: 6 4
```

## T9 Software Development Technologies

```mermaid
flowchart LR
  n_technologies["Technologies<br/>/technologies"]:::placeholder
  n_technologies_react["React<br/>/technologies/react"]:::existing
  n_technologies --> n_technologies_react
  n_technologies_nextjs["Next.js<br/>/technologies/nextjs"]:::existing
  n_technologies --> n_technologies_nextjs
  n_technologies_nodejs["Node.js<br/>/technologies/nodejs"]:::existing
  n_technologies --> n_technologies_nodejs
  n_technologies_python_ai["Python AI<br/>/technologies/python-ai"]:::existing
  n_technologies --> n_technologies_python_ai
  n_technologies_laravel["Laravel<br/>/technologies/laravel"]:::existing
  n_technologies --> n_technologies_laravel
  n_technologies_flutter["Flutter<br/>/technologies/flutter"]:::existing
  n_technologies --> n_technologies_flutter
  n_technologies_aws_cloud["AWS Cloud<br/>/technologies/aws-cloud"]:::existing
  n_technologies --> n_technologies_aws_cloud
  n_resources_guides_postgresql_database_design["PostgreSQL Database Design"]:::resource
  n_technologies <-.-> n_resources_guides_postgresql_database_design
  n_resources_guides_how_to_choose_a_tech_stack["PROPOSED: How To Choose A Tech Stack"]:::proposed
  n_technologies -.-> n_resources_guides_how_to_choose_a_tech_stack
  classDef existing fill:#ffffff,stroke:#7a1fa2
  classDef resource fill:#f3e8fb,stroke:#AF00E8
  classDef placeholder fill:#fff4e5,stroke:#d97706,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,stroke-dasharray: 6 4
```

## T10 Developer Hiring

```mermaid
flowchart LR
  n_hire["Hire<br/>/hire"]:::existing
  n_hire_ai_developers["AI Developers<br/>/hire/ai-developers"]:::existing
  n_hire --> n_hire_ai_developers
  n_hire_dedicated_team["Dedicated Team<br/>/hire/dedicated-team"]:::existing
  n_hire --> n_hire_dedicated_team
  n_hire_react_developers["React Developers<br/>/hire/react-developers"]:::existing
  n_hire --> n_hire_react_developers
  n_hire_nodejs_developers["Node.js Developers<br/>/hire/nodejs-developers"]:::existing
  n_hire --> n_hire_nodejs_developers
  n_hire_flutter_developers["Flutter Developers<br/>/hire/flutter-developers"]:::existing
  n_hire --> n_hire_flutter_developers
  n_hire_staff_augmentation["Staff Augmentation<br/>/hire/staff-augmentation"]:::existing
  n_hire --> n_hire_staff_augmentation
  classDef existing fill:#ffffff,stroke:#7a1fa2
  classDef resource fill:#f3e8fb,stroke:#AF00E8
  classDef placeholder fill:#fff4e5,stroke:#d97706,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,stroke-dasharray: 6 4
```

## T11 Software Development Education

```mermaid
flowchart LR
  n_resources_guides["Guides<br/>/resources/guides"]:::existing
  n_resources["Resources<br/>/resources"]:::existing
  n_resources_guides --> n_resources
  n_resources_templates["Templates<br/>/resources/templates"]:::existing
  n_resources_guides --> n_resources_templates
  n_resources_free_tools["Free Tools<br/>/resources/free-tools"]:::existing
  n_resources_guides --> n_resources_free_tools
  n_resources_case_studies["Case Studies<br/>/resources/case-studies"]:::existing
  n_resources_guides --> n_resources_case_studies
  n_resources_blog["Blog<br/>/resources/blog"]:::existing
  n_resources_guides --> n_resources_blog
  n_resources_guides_software_requirements_specification_guide["Software Requirements Specification Gui…"]:::resource
  n_resources_guides <-.-> n_resources_guides_software_requirements_specification_guide
  n_resources_guides_rest_api_design_guide["REST API Design Guide"]:::resource
  n_resources_guides <-.-> n_resources_guides_rest_api_design_guide
  n_resources_guides_monolith_vs_microservices["Monolith vs Microservices"]:::resource
  n_resources_guides <-.-> n_resources_guides_monolith_vs_microservices
  n_resources_guides_postgresql_database_design["PostgreSQL Database Design"]:::resource
  n_resources_guides <-.-> n_resources_guides_postgresql_database_design
  n_resources_guides_how_to_build_a_saas_mvp["How To Build A SaaS MVP"]:::resource
  n_resources_guides <-.-> n_resources_guides_how_to_build_a_saas_mvp
  n_resources_guides_how_to_publish_an_app["How To Publish An App"]:::resource
  n_resources_guides <-.-> n_resources_guides_how_to_publish_an_app
  n_resources_guides_software_architecture_patterns["PROPOSED: Software Architecture Patterns"]:::proposed
  n_resources_guides -.-> n_resources_guides_software_architecture_patterns
  n_resources_guides_software_testing_strategy["PROPOSED: Software Testing Strategy"]:::proposed
  n_resources_guides -.-> n_resources_guides_software_testing_strategy
  classDef existing fill:#ffffff,stroke:#7a1fa2
  classDef resource fill:#f3e8fb,stroke:#AF00E8
  classDef placeholder fill:#fff4e5,stroke:#d97706,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,stroke-dasharray: 6 4
```

## T12 AI Education and Resources

```mermaid
flowchart LR
  n_resources_glossary["Glossary<br/>/resources/glossary"]:::placeholder
  n_resources_guides_how_to_build_a_rag_application["How To Build A RAG Application<br/>/resources/guides/how-to-build-a-rag-application"]:::existing
  n_resources_glossary --> n_resources_guides_how_to_build_a_rag_application
  n_resources_guides_how_to_prepare_for_ai_adoption["How To Prepare For AI Adoption<br/>/resources/guides/how-to-prepare-for-ai-adoption"]:::existing
  n_resources_glossary --> n_resources_guides_how_to_prepare_for_ai_adoption
  n_resources_case_studies_rag_internal_knowledge_assistant["RAG Internal Knowledge Assistant"]:::resource
  n_resources_glossary <-.-> n_resources_case_studies_rag_internal_knowledge_assistant
  n_resources_free_tools_ai_readiness_assessment["AI Readiness Assessment"]:::resource
  n_resources_glossary <-.-> n_resources_free_tools_ai_readiness_assessment
  n_resources_free_tools_ai_roi_calculator["AI ROI Calculator"]:::resource
  n_resources_glossary <-.-> n_resources_free_tools_ai_roi_calculator
  n_resources_templates_ai_project_evaluation_checklist["AI Project Evaluation Checklist"]:::resource
  n_resources_glossary <-.-> n_resources_templates_ai_project_evaluation_checklist
  n_resources_glossary["PROPOSED: Glossary"]:::proposed
  n_resources_glossary -.-> n_resources_glossary
  n_resources_guides_ai_application_development_guide["PROPOSED: AI Application Development Guide"]:::proposed
  n_resources_glossary -.-> n_resources_guides_ai_application_development_guide
  n_resources_guides_integrate_ai_into_existing_software["PROPOSED: Integrate AI Into Existing Software"]:::proposed
  n_resources_glossary -.-> n_resources_guides_integrate_ai_into_existing_software
  classDef existing fill:#ffffff,stroke:#7a1fa2
  classDef resource fill:#f3e8fb,stroke:#AF00E8
  classDef placeholder fill:#fff4e5,stroke:#d97706,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,stroke-dasharray: 6 4
```

## T13 UK Location Coverage

```mermaid
flowchart LR
  n_locations["Locations<br/>/locations"]:::existing
  n_locations_london["London<br/>/locations/london"]:::placeholder
  n_locations --> n_locations_london
  n_locations_manchester["Manchester<br/>/locations/manchester"]:::placeholder
  n_locations --> n_locations_manchester
  n_locations_birmingham["Birmingham<br/>/locations/birmingham"]:::placeholder
  n_locations --> n_locations_birmingham
  n_locations_leeds["Leeds<br/>/locations/leeds"]:::placeholder
  n_locations --> n_locations_leeds
  n_locations_glasgow["Glasgow<br/>/locations/glasgow"]:::placeholder
  n_locations --> n_locations_glasgow
  n_locations_edinburgh["Edinburgh<br/>/locations/edinburgh"]:::placeholder
  n_locations --> n_locations_edinburgh
  n_locations_bristol["Bristol<br/>/locations/bristol"]:::placeholder
  n_locations --> n_locations_bristol
  n_locations_liverpool["Liverpool<br/>/locations/liverpool"]:::placeholder
  n_locations --> n_locations_liverpool
  n_locations_sheffield["Sheffield<br/>/locations/sheffield"]:::placeholder
  n_locations --> n_locations_sheffield
  n_locations_newcastle["Newcastle<br/>/locations/newcastle"]:::placeholder
  n_locations --> n_locations_newcastle
  n_locations_nottingham["Nottingham<br/>/locations/nottingham"]:::placeholder
  n_locations --> n_locations_nottingham
  n_locations_cardiff["Cardiff<br/>/locations/cardiff"]:::placeholder
  n_locations --> n_locations_cardiff
  classDef existing fill:#ffffff,stroke:#7a1fa2
  classDef resource fill:#f3e8fb,stroke:#AF00E8
  classDef placeholder fill:#fff4e5,stroke:#d97706,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,stroke-dasharray: 6 4
```

## T14 Company Expertise and Trust

```mermaid
flowchart LR
  n_about["About<br/>/about"]:::existing
  n_about_who_we_are["Who We Are<br/>/about/who-we-are"]:::existing
  n_about --> n_about_who_we_are
  n_about_mission_vision["Mission Vision<br/>/about/mission-vision"]:::existing
  n_about --> n_about_mission_vision
  n_contact["Contact<br/>/contact"]:::existing
  n_about --> n_contact
  n_portfolio["Portfolio<br/>/portfolio"]:::placeholder
  n_about --> n_portfolio
  n_resources_case_studies["Case Studies<br/>/resources/case-studies"]:::existing
  n_about --> n_resources_case_studies
  n_privacy_policy["Privacy Policy<br/>/privacy-policy"]:::existing
  n_about --> n_privacy_policy
  n_terms_and_conditions["Terms And Conditions<br/>/terms-and-conditions"]:::existing
  n_about --> n_terms_and_conditions
  classDef existing fill:#ffffff,stroke:#7a1fa2
  classDef resource fill:#f3e8fb,stroke:#AF00E8
  classDef placeholder fill:#fff4e5,stroke:#d97706,stroke-dasharray: 4 3
  classDef proposed fill:#f5f5f5,stroke:#6b7280,stroke-dasharray: 6 4
```
