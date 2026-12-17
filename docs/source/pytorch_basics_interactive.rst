PyTorch Basics
==============

Training a model is a loop: make a guess, measure how wrong it was,
figure out which direction reduces that wrongness, nudge the model
that way, and repeat thousands of times. PyTorch's whole job is
providing the machinery for that loop -- turning your data into
numbers, running the model's guess, and doing the calculus for you.
This page builds the smallest possible version of that loop for
real, not as an animation: an actual model, an actual loss, and
actual calculus, fitting an actual line to actual data.

.. list-table:: Key terms
   :header-rows: 1
   :class: longtable
   :widths: 18 47 35

   * - Term
     - What it is
     - Everyday picture
   * - **Tensor**
     - A grid of numbers: 0-D single value, 1-D list, 2-D table, and up
     - A spreadsheet, or a stack of them
   * - **Parameter**
     - A number the model learns (w and b here)
     - A dial the trainer turns
   * - **Forward pass**
     - Run the model to get a prediction
     - Making a guess
   * - **Loss**
     - One number measuring how wrong the guess was
     - A score where lower is better
   * - **Autograd**
     - Computes the gradient of the loss for every parameter
     - A guide telling each dial which way to turn
   * - **Gradient descent**
     - Nudge each parameter against its gradient, repeat
     - Walking downhill in fog by feeling the slope
   * - **gradcheck**
     - Compare analytic and numerical gradients to verify them
     - Checking your sum with a second method

Tensors: Everything Becomes a Grid of Numbers
--------------------------------------------------------

A tensor is just a grid of numbers -- a single number is a 0-D
tensor, a list is 1-D, a table is 2-D, and a stack of tables is 3-D
and beyond. The reason this matters: a photo becomes a grid of
pixel-brightness numbers, a sentence becomes a grid of word-code
numbers, sound becomes a grid of wave-height numbers -- and once
*anything* is a grid of numbers, the same fast, parallel hardware can
crunch all of it the same way. See :doc:`cpu_vs_gpu_interactive` for
exactly how much faster that grid-crunching gets once a problem is
big enough to be worth handing to a GPU.

Play With It
------------------

.. raw:: html
   :file: _static/pytorch_basics_widget.html

The dataset above -- six ``(x, y)`` points, shown as an actual 2-row
tensor -- is real, noisy data generated from an underlying
``y = 2x + 1`` relationship. The model is the simplest possible one:
``predict(x) = w*x + b``. Click **Step Once** to watch a single
forward pass, loss calculation, and gradient update happen, or
**Train 200 Steps** to watch ``w`` and ``b`` converge toward the true
2 and 1 while the loss curve drops.

Autograd: Real Calculus, Not a Black Box
------------------------------------------------

Training needs an answer to "which direction, and how much, do I
nudge each parameter to reduce the loss?" -- that's a derivative of
the loss with respect to each parameter, and PyTorch's *autograd*
computes it automatically instead of you deriving it by hand.
"Automatic" doesn't mean "trust me": click **Check Autograd** in the
widget above and it computes the gradient two completely different
ways at the model's current parameters -- once analytically (the
same closed-form derivative PyTorch's autograd would compute) and
once numerically, by nudging each parameter a tiny amount and
measuring how much the loss actually moved (a finite-difference
approximation of the same derivative). The two independent methods
agree to about nine decimal places. This is exactly the technique
PyTorch's own test suite (``gradcheck``) uses to verify that a
hand-written backward pass is genuinely correct calculus, not just
code that looks plausible.

From One Line to a Neural Network
------------------------------------------

``predict(x) = w*x + b`` is already a complete (if tiny) instance of
every piece a full neural network has: parameters to learn (``w``,
``b``), a forward pass, a loss, and a backward pass. A real network
stacks many of these -- called *layers* -- with a non-linear function
between them so the whole stack can bend into curves a single
straight line never could, rather than collapsing back into one big
linear equation. PyTorch ships pre-built layers (``Linear``, and many
others) specifically so you assemble that stack instead of
hand-deriving the calculus for every layer yourself -- but the loop
this page's widget runs (forward, loss, backward, update, repeat) is
identical to the loop training any of those larger networks, just
with more parameters and a longer gradient calculation.

Remember
------------

#. A tensor is a grid of numbers of any dimension -- the format
   everything (images, text, audio) gets converted into so the same
   hardware and math can operate on all of it.
#. Training is one loop, repeated: forward pass, measure loss,
   backward pass (compute gradients), update parameters. Every model
   from a one-line linear fit to a full deep network runs this exact
   loop.
#. Autograd computes real derivatives, and that correctness is
   checkable -- comparing the analytical gradient against a
   finite-difference numerical one (``gradcheck``) is the actual
   technique used to verify it, not a leap of faith.
#. Stacking layers with non-linear functions between them is what
   turns this page's straight-line fit into a network that can learn
   curved, complex relationships -- the training loop itself doesn't
   change.

See Also
--------------

:doc:`cpu_vs_gpu_interactive` for why this training loop is normally
run on a GPU rather than a CPU once the tensors involved get large.
:doc:`cuda_gpu_architecture` for why matrix multiplication --
literally what ``predict(x) = w*x + b`` becomes once ``x`` is a whole
batch of inputs at once -- is the specific operation GPUs are built
around.
