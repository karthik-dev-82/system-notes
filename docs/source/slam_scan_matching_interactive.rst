SLAM: The Chicken-and-Egg Loop
==============================

"You need a map to know where you are, but you need to know where you
are to make a map" is the right intuition, but the actual mechanism
that breaks the chicken-and-egg deadlock is concrete: use your noisy
motion estimate as a *starting guess*, then correct that guess by
matching the new scan against the map you've already built. That
correction step -- scan matching -- is what this widget makes real.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **SLAM**
     - Simultaneous Localization and Mapping: building a map while working out where you are in it
     - Drawing a map of a cave while exploring it in the dark
   * - **Odometry**
     - A noisy estimate of motion from wheels or similar
     - Counting your steps with an unreliable pedometer
   * - **Drift**
     - Small errors adding up over time
     - A compass that is slightly off on every step
   * - **Scan matching**
     - Correcting a guess by aligning a new scan with the map so far
     - Lining a new photo up with the picture already on the wall
   * - **ICP**
     - Iterative Closest Point: a method that matches two point sets by repeatedly pairing nearest points
     - Nudging two tracings until they overlap

Play With It
------------------

Same true path, same noisy odometry commands, run through two
strategies side by side. The left map just integrates the noise
directly and drifts. The right map uses the exact same noisy command
only as a starting guess, then refines it with real point-to-point ICP
(Iterative Closest Point) against the map built so far. Take a few
steps and watch the two error lines pull apart -- then click "Run 100
trials" to see the live aggregate statistic instead of taking the
claim on faith.

.. raw:: html
   :file: _static/slam_scan_matching_widget.html

See :doc:`lidar_pointcloud_interactive` for the sensor half of this
picture on its own, and :doc:`lidar_slam` for the full write-up both
widgets are built from. See :doc:`ros1_vs_ros2_interactive` for how
the programs on a robot find each other and pass data like these
scans around.

Things to Try
--------------

* Press **Take a step** a few times and watch the two error lines pull apart.
* Press **New random run** and repeat to see it is not one lucky path.
* Press **Run 100 trials & compare** to see the aggregate result instead of one run.

Remember
------------

#. SLAM builds a map while working out where the robot is in it.
#. Odometry drifts because small errors add up.
#. Scan matching corrects the guess by aligning a new scan with the map so far.

