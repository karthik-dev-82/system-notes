Processor Architecture: Beyond the Bridges
==========================================

Where memory and I/O actually connect inside a modern chip -- and why
"northbridge" and "southbridge," the terms most explainers still use,
describe almost nothing built in the last decade. Grounded in the
2008-era Intel motherboard model (front-side bus, northbridge,
southbridge) for context, then a floor plan for modern x86 (Intel and
AMD) and modern ARM (mobile and server), side by side.

.. raw:: html
   :file: _static/processor_architecture_widget.html

See Also
--------------

See :doc:`network_interfaces` for the same "what connects to what"
question one layer up the stack, at the network-interface level rather
than the chip level. See :doc:`cuda_gpu_architecture` for the same
question applied to GPUs, where memory sits even closer to the compute
than anything on this page. See :doc:`cpu_vs_gpu_interactive` for why
the CPU's flexible-core design this page describes doesn't automatically
lose to a GPU -- a real, drag-it-yourself crossover point.
