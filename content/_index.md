---
title: "Vivace"
description: "An open ecosystem of Symfony bundles for long-lived business applications, with a lean admin framework at its core."

hero:
  status: "Open source - MIT licensed - Version 1.0 released"
  title: "Built to"
  highlight: "evolve."
  text: "Vivace is an open ecosystem of Symfony bundles for long-lived business applications. At its core is a lean admin framework built from the Sonata Project, and around it grow independent bundles proven in production."
  primary:
    label: "Explore on GitHub"
    url: "https://github.com/vivace-project"
  secondary:
    label: "Take the tour"
    url: "#tour"
  install: "composer require vivace-project/admin-bundle"
  installNote: "Version 1.0 is available on Packagist."
  screen:
    image: "dashboard"
    url: "localhost:8000/admin/dashboard"
    alt: "Vivace admin dashboard with statistics, a weekly order chart and admin blocks for sales and catalog"
  audit:
    title: "Order #10480 updated"
    text: "Status: Paid → Shipped"
    meta: "A. Meier - 2 minutes ago - audit-bundle"
  messenger:
    label: "Messenger Insight"
    value: "18,452"
    text: "messages handled today"
    failed: "3 failed"
    action: "Retry all"

platform:
  - "Symfony 7.4 LTS and 8.x"
  - "PHP 8.2 or higher"
  - "Doctrine ORM"
  - "Modern theme on AdminLTE 4"
  - "MIT License"

tour:
  eyebrow: "A tour of the admin"
  title: "Complex back offices, calmly handled."
  text: "Lists, filters, forms, exports, permissions and dashboards come with the core. The adminlte-theme-bundle gives them a modern face with light and dark mode, and every screen stays yours to extend."
  tabsLabel: "Choose a screen"
  note: "Screenshots of the Vivace demo, with example data; run it yourself with `vivace demo`. Messenger Insight is a preview of a planned bundle."
  screens:
    - id: "lists"
      tab: "Lists"
      title: "Lists, sorting and batch actions"
      text: "Sortable lists in list or mosaic view, with quick filters right in the table header. Run batch actions on selected records or on all of them at once, and download the result, for example as CSV, XLSX or JSON."
      image: "list"
      alt: "Order list with filters in the table header, status badges, row actions and batch actions"
    - id: "filters"
      tab: "Filters"
      title: "Filters you switch on as needed"
      text: "Pick the filters you need from the Filters menu and combine them. Advanced filters add operators such as contains or equals for precise queries."
      image: "filters"
      alt: "Order list with an open filter box for customer type and order date"
    - id: "forms"
      tab: "Forms"
      title: "Forms for real domains"
      text: "Tabs and groups, embedded collections, autocomplete for related records and date pickers, with the actions of the record always at hand."
      image: "form"
      alt: "Order form with tabs, field groups, an item collection and the update actions"
    - id: "locking"
      tab: "Locking"
      title: "One editor at a time"
      text: "The admin lock bundle locks a record while someone has its edit page open. Others see who is editing it and since when, the form opens by itself once they are done, and nothing overwrites their changes in the meantime."
      image: "lock"
      alt: "Order form locked by another user, with a notice who is editing it and since when"
    - id: "history"
      tab: "History"
      title: "Every change on record"
      text: "The audit bundle records the changes of the Doctrine entities you choose: who changed what and when, with the state before and after. In the admin, every record gets its history, and the audit log lists all changes."
      image: "history"
      alt: "Audit log entry of an order marked as shipped, with the changed fields highlighted before and after"
    - id: "messenger"
      tab: "Messenger"
      title: "Messenger Insight"
      text: "Watch transports, queues and scheduled tasks. See what failed and why, then retry with one click. Part of the ecosystem and usable on its own."
      image: "messenger"
      alt: "Messenger Insight overview with throughput per hour, transports and failed messages"

packages:
  eyebrow: "Two roots, one home"
  title: "A lean core. A growing ecosystem."
  text: "The admin is where Vivace starts, not where it ends. The core continues a carefully selected part of the Sonata Project. The ecosystem brings together bundles that grew out of concrete needs in our own products. Under Vivace they share one set of standards and one release discipline."
  core:
    title: "Core"
    text: "Developed together in one monorepo, released in lockstep, installed as independent Composer packages."
    items:
      - name: "vivace-project/admin-bundle"
        text: "Admin framework with lists, filters, forms, batch actions and permissions"
      - name: "vivace-project/admin-orm-bundle"
        text: "Doctrine ORM integration for the admin"
      - name: "vivace-project/block-bundle"
        text: "Block infrastructure for dashboards and pages"
      - name: "vivace-project/exporter"
        text: "Data export to CSV, JSON, XML and spreadsheet formats"
      - name: "vivace-project/form-extensions"
        text: "Additional Symfony form types and extensions"
      - name: "vivace-project/twig-extensions"
        text: "Twig extensions and helpers"
  ecosystem:
    title: "Ecosystem"
    text: "Independent repositories with their own release cycles. Proven in production at Byteworks, now developed in the open."
    note: "None of them is required by the core, and the ecosystem is open for more."
    items:
      - name: "adminlte-theme-bundle"
        icon: "layout"
        text: "Modern admin interface based on AdminLTE 4, with light and dark mode. The screens on this page use it."
      - name: "audit-bundle"
        icon: "history"
        text: "Automatic change tracking for Doctrine entities, with admin integration."
      - name: "admin-lock-bundle"
        icon: "lock"
        text: "Locks a record in the admin while someone edits it, so no change gets lost."
      - name: "messenger-insight-bundle"
        icon: "activity"
        text: "Monitoring, history and management for Symfony Messenger and Scheduler."
      - name: "feature-flag-bundle"
        icon: "flag"
        text: "Lean feature flags for Symfony, independent of the admin."
      - name: "html-min"
        icon: "code"
        text: "Safe HTML minification for PHP that never changes what the browser renders."

start:
  eyebrow: "Get started"
  title: "An admin class is all it takes."
  text: "Describe lists, filters and forms in plain PHP. Vivace builds the screens, routes, permissions and exports around them. Requires PHP 8.2 or higher and Symfony 7.4 LTS or 8.x."
  steps:
    - "Create a project with `vivace new`, or require `admin-bundle` and `admin-orm-bundle`"
    - "Write an admin class for your entity"
    - "Add the adminlte-theme-bundle for the look shown above"
  file: "src/Admin/OrderAdmin.php"
  code: |
    <?php

    namespace App\Admin;

    use Vivace\AdminBundle\Admin\AbstractAdmin;
    use Vivace\AdminBundle\Datagrid\ListMapper;
    use Vivace\AdminBundle\Form\FormMapper;

    final class OrderAdmin extends AbstractAdmin
    {
        protected function configureListFields(ListMapper $list): void
        {
            $list
                ->addIdentifier('number')
                ->add('customer')
                ->add('status')
                ->add('total', 'currency', ['currency' => 'CHF']);
        }

        protected function configureFormFields(FormMapper $form): void
        {
            $form
                ->with('General')
                    ->add('customer')
                    ->add('status')
                ->end();
        }
    }

principles:
  eyebrow: "Principles"
  title: "Made to be maintained for a long time."
  items:
    - title: "Keep the core lean, let the ecosystem grow"
      text: "The core stays small and focused. Everything else lives in independent repositories and evolves at its own pace."
    - title: "Useful on its own"
      text: "Ecosystem bundles each solve one problem, work in any Symfony application where possible and integrate with the admin where it adds value."
    - title: "Migration first, innovation second"
      text: "Existing applications come along first. New ideas follow on a stable foundation."
    - title: "Centralize standards, not complexity"
      text: "Shared tooling, reusable workflows and common conventions instead of copied configuration."
    - title: "Reliable by design"
      text: "Shared responsibility, documented processes and automation that reports every failure keep Vivace stable and secure over the long term."

origin:
  eyebrow: "Origin"
  title: "Standing on the shoulders of Sonata."
  note: "Vivace is Italian for lively, a tempo marking in music. It stands for a project that keeps moving."
  paragraphs:
    - "The core of Vivace builds on more than fifteen years of work by Thomas Rabaix and the contributors of the Sonata Project. We are grateful for everything they have built."
    - "Vivace is an independent project. It is not affiliated with or endorsed by the Sonata Project and does not claim to be its official successor. Every core package keeps its original MIT license and copyright notice and records the exact upstream release it was derived from."
    - "The ecosystem bundles were created at [Byteworks GmbH](https://byteworks.ch) in Zürich, Switzerland, which initiated Vivace and maintains it together with everyone who wants to help shape it."

cta:
  title: "Help shape what comes next."
  text: "Issues and pull requests for the core belong in the core repository. Ecosystem projects accept contributions in their own repositories."
  primary:
    label: "Open the core repository"
    url: "https://github.com/vivace-project/core"
  secondary:
    label: "Contributing guide"
    url: "https://github.com/vivace-project/core/blob/main/CONTRIBUTING.md"
---
