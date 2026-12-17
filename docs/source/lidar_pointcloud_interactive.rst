LIDAR Ray-Casting & Point Clouds
================================

"Shoots lasers, measures bounce-back time, builds a point cloud" is
the right idea but skips the part that actually makes it work: turning
one measured round-trip time into one exact (x, y) dot requires real
ray-vs-wall geometry, not just a distance number floating in the air.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **LiDAR**
     - A sensor that fires laser pulses and measures how long they take to bounce back
     - A bat's echo, with light
   * - **Ray**
     - One laser beam travelling in a straight line from the scanner
     - One thrown string
   * - **Time of flight**
     - The round-trip time of a pulse, which gives the distance
     - Counting the seconds before an echo returns
   * - **Point cloud**
     - The set of dots where rays first hit surfaces
     - Dot-to-dot with no lines drawn yet
   * - **Terrestrial vs mobile**
     - A stationary scanner versus one that accumulates scans while moving
     - A tripod photo versus walking and filming

Play With It
------------------

Click anywhere in the open tunnel below to place the scanner. It casts
a ring of rays outward, finds exactly where each one first hits a
wall, and drops a point-cloud dot there -- all from real ray-segment
intersection math, not placed decorations. Inspect any individual ray
to see its actual round-trip time-of-flight calculation. Switch to
Mobile mode and move the scanner to a few different spots to watch the
point cloud fill in gaps a single stationary scan could never see.

.. raw:: html
   :file: _static/lidar_pointcloud_widget.html

See :doc:`lidar_slam` for the full write-up this widget is built from,
and the companion SLAM scan-matching widget for what happens when the
scanner's own position isn't known in advance either.

Things to Try
--------------

* Click in the tunnel to place the scanner and see where each ray first hits a wall.
* Inspect one ray and read its round-trip time-of-flight calculation.
* Switch to **Mobile** mode, move the scanner to a few spots and watch the point cloud fill in gaps.
* Press **Clear point cloud** and compare one stationary scan with an accumulated one.

Remember
------------

#. A LiDAR fires laser pulses and measures the round-trip time to get distance.
#. A point cloud is the set of dots where each ray first hit a surface.
#. A scanner that moves accumulates scans into one map.

