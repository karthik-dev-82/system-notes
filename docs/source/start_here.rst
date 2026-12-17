Start Here
==========

These notes are a collection of small, hands-on explainers. You can read in any order,
but the pages build on each other. Pick a path below, follow it top to bottom, and
play with the widget on each page before moving on.

How each page is laid out:

* **Key terms** table up front: each term with a plain explanation and an everyday picture.
* **Play With It**: an interactive widget. Try it before reading the details.
* **Things to Try**: guided experiments to run in the widget.
* **Remember**: the short takeaway to keep.

Want to see where you are heading? Every path below ends somewhere useful for
a senior or principal engineer: designing systems, debugging production, or
explaining a trade-off clearly.

Path 1: How a Request Travels (networking, end to end)
------------------------------------------------------

Follow one click from your browser to a server and back, one layer at a time.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 6 34 60

   * - Step
     - Page
     - Why now
   * - 1
     - :doc:`dns_resolution_interactive`
     - Start with the name lookup: how a hostname becomes an address.
   * - 2
     - :doc:`tcp_udp_interactive`
     - Then the two ways to carry bytes, and what reliability costs.
   * - 3
     - :doc:`tcp_congestion_control_interactive`
     - How TCP avoids flooding the network.
   * - 4
     - :doc:`tls_cert_chain_interactive`
     - How the connection becomes private and trusted.
   * - 5
     - :doc:`rest_api_interactive`
     - The application layer: resources, verbs, status codes.
   * - 6
     - :doc:`rest_vs_rpc_interactive`
     - Why retries are dangerous, and idempotency.
   * - 7
     - :doc:`long_poll_vs_ws_interactive`
     - When the server needs to push to you.
   * - 8
     - :doc:`proxy_servers_interactive`
     - The middlemen on the way.
   * - 9
     - :doc:`cdn_interactive`
     - Putting copies of the answer close to the reader.

Path 2: Inside the Operating System (memory and processes)
----------------------------------------------------------

Understand what the kernel does for every program you run.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 6 34 60

   * - Step
     - Page
     - Why now
   * - 1
     - :doc:`process_memory_layout_interactive`
     - What a process's memory looks like.
   * - 2
     - :doc:`vma_paging_interactive`
     - How the kernel hands out memory lazily.
   * - 3
     - :doc:`cow_fork_interactive`
     - How fork() can be nearly free.
   * - 4
     - :doc:`page_cache_interactive`
     - How files and memory share one cache.
   * - 5
     - :doc:`latency_numbers_interactive`
     - The cost of each hop, to build intuition.
   * - 6
     - :doc:`threads_sync_interactive`
     - Threads and the need for synchronization.
   * - 7
     - :doc:`priority_inversion_interactive`
     - A classic scheduling trap.
   * - 8
     - :doc:`proc_filesystem`
     - Reading all of it live from /proc.

Path 3: Containers and the Linux Plumbing Under Them
----------------------------------------------------

What a container really is, built from kernel pieces.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 6 34 60

   * - Step
     - Page
     - Why now
   * - 1
     - :doc:`linux_fs_basics_interactive`
     - Inodes, links and mounts: the base layer.
   * - 2
     - :doc:`overlayfs_interactive`
     - Image layers and copy-up.
   * - 3
     - :doc:`network_interfaces_interactive`
     - Bridges, veth and VLANs.
   * - 4
     - :doc:`docker_packet_journey_interactive`
     - A packet leaving and returning to a container.
   * - 5
     - :doc:`kernel_networking_docker_internals`
     - The full reference once the pieces make sense.

Path 4: Data and Storage
------------------------

From how one database finds a row to how many machines agree.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 6 34 60

   * - Step
     - Page
     - Why now
   * - 1
     - :doc:`databases_postgresql_mongodb_redis`
     - The map of the database families.
   * - 2
     - :doc:`db_index_scan_interactive`
     - Why indexes matter.
   * - 3
     - :doc:`db_composite_index_interactive`
     - The leftmost prefix rule.
   * - 4
     - :doc:`db_acid_transaction_interactive`
     - What a transaction guarantees.
   * - 5
     - :doc:`normalization_denormalization_interactive`
     - Shaping data for reads or writes.
   * - 6
     - :doc:`cache_strategies_interactive`
     - Keeping hot data close.
   * - 7
     - :doc:`database_sharding_interactive`
     - Splitting data across machines.
   * - 8
     - :doc:`consistent_hashing_interactive`
     - Splitting it without reshuffling everything.
   * - 9
     - :doc:`cassandra_interactive`
     - A database built around those ideas.

Path 5: Distributed Systems and System Design
---------------------------------------------

The building blocks, then the method that combines them.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 6 34 60

   * - Step
     - Page
     - Why now
   * - 1
     - :doc:`cap_theorem_interactive`
     - The core trade-off.
   * - 2
     - :doc:`raft_consensus_interactive`
     - How machines agree on one answer.
   * - 3
     - :doc:`delivery_semantics_interactive`
     - At-most-once, at-least-once, exactly-once.
   * - 4
     - :doc:`kafka_topic_interactive`
     - A log as the backbone of a system.
   * - 5
     - :doc:`message_broker_interactive`
     - Queues and brokers compared.
   * - 6
     - :doc:`rate_limiting_interactive`
     - Protecting a service from its clients.
   * - 7
     - :doc:`resilience_patterns_interactive`
     - Protecting a service from its dependencies.
   * - 8
     - :doc:`bloom_filter_interactive`
     - A small probabilistic helper.
   * - 9
     - :doc:`architectural_patterns`
     - The shapes whole systems take.
   * - 10
     - :doc:`system_design`
     - The method, with worked cases.
   * - 11
     - :doc:`principal_leadership`
     - The decisions and influence side of the role.

Path 6: Modern C++
------------------

Ownership first, then the language machinery, then patterns.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 6 34 60

   * - Step
     - Page
     - Why now
   * - 1
     - :doc:`cpp_memory_interactive`
     - Stack, heap and pointers.
   * - 2
     - :doc:`cpp_raii_smart_pointers_interactive`
     - RAII: cleanup tied to scope.
   * - 3
     - :doc:`cpp_smart_pointers_interactive`
     - Choosing unique, shared or weak.
   * - 4
     - :doc:`cpp_move_semantics_interactive`
     - Moving instead of copying.
   * - 5
     - :doc:`cpp_vtable_interactive`
     - How virtual calls work.
   * - 6
     - :doc:`cpp_exception_unwind_interactive`
     - What happens when something throws.
   * - 7
     - :doc:`cpp_scoped_lock_interactive`
     - Locking safely.
   * - 8
     - :doc:`cpp_futures_promises_interactive`
     - Passing results between threads.
   * - 9
     - :doc:`cpp_coroutines_interactive`
     - Suspendable functions.
   * - 10
     - :doc:`cpp_ranges_interactive`
     - Composable pipelines over data.

Path 7: Python Concurrency
--------------------------

Start with generators, end with choosing a concurrency model.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 6 34 60

   * - Step
     - Page
     - Why now
   * - 1
     - :doc:`python_generators_interactive`
     - Lazy sequences.
   * - 2
     - :doc:`python_context_managers_interactive`
     - Setup and cleanup with with.
   * - 3
     - :doc:`python_coroutines_interactive`
     - Functions that can pause.
   * - 4
     - :doc:`python_asyncio_gather_interactive`
     - Running many at once.
   * - 5
     - :doc:`python_async_generators_interactive`
     - Async streams.
   * - 6
     - :doc:`python_concurrency_interactive`
     - Processes vs threads vs asyncio: when to use which.

Path 8: Robots and Embedded Systems
-----------------------------------

Sensing, locating, and the hardware and build chain around it.

.. list-table::
   :class: longtable
   :header-rows: 1
   :widths: 6 34 60

   * - Step
     - Page
     - Why now
   * - 1
     - :doc:`lidar_pointcloud_interactive`
     - How a LIDAR scan is produced.
   * - 2
     - :doc:`slam_scan_matching_interactive`
     - Mapping and locating at the same time.
   * - 3
     - :doc:`lidar_slam`
     - The reference page.
   * - 4
     - :doc:`ros1_vs_ros2_interactive`
     - The middleware.
   * - 5
     - :doc:`can_arbitration_interactive`
     - A bus used in vehicles and machines.
   * - 6
     - :doc:`watchdog_timer_interactive`
     - Recovering from a hung device.
   * - 7
     - :doc:`yocto_sysroots_interactive`
     - Building software for another device.
   * - 8
     - :doc:`system_design_robot_fleet`
     - A fleet-scale design case.
