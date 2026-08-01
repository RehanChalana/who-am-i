<p align="middle">
 <img width="150" height="150" alt="SPF" src="https://gist.github.com/user-attachments/assets/1fef97b8-9617-4735-b717-7ef4b6bc7a9c" />
<span style="padding-left:20px"> &nbsp;
</p>

<h1 align="center">Google Summer of Code 2025:  Work Product Submission</h1>
<h2 align="center">Symbolic Path Finder<br><a href="https://summerofcode.withgoogle.com/programs/2025/projects/XWELkdRG">Support portfolio of solvers in SPF </a></h2>
<h3 align="center">Rehan Chalana (<a href="https://github.com/RehanChalana">@RehanChalana</a>)</h3>

## Project Abstract
 Java PathFinder [JPF](https://github.com/javapathfinder) is an extensible software analysis framework for java bytecode which can be used to check for concurrency defects like deadlocks, and unhandled exceptions like NullPointerExceptions and AssertionErrors. Symbolic PathFinder [SPF](https://github.com/SymbolicPathFinder/jpf-symbc) is its extension that enables symbolic execution of java programs. The main goal of this project was to enable the simultaneous invocation of multiple constraint solvers, where execution halts as soon as any solver returns a satisfactory result. This approach is expected to enhance SPF's ability to handle a broader range of constraints. This Project will extend SPF branches [sv-comp](https://github.com/SymbolicPathFinder/jpf-symbc/tree/sv-comp) and [solver-portfolio](https://github.com/SymbolicPathFinder/jpf-symbc/tree/solver-portfolio).

My contributions include several pull requests that improved solver handling and infrastructure:  

| Pull Request  | Description | Status  |
| :-----------  | :----------:  | -------: |
| [#121](https://github.com/SymbolicPathFinder/jpf-symbc/pull/121)             | restrict integer variable bounds for Choco Solver  |  Merged  |
| [#123](https://github.com/SymbolicPathFinder/jpf-symbc/pull/123)             | improve parsing of Real Symbolic Variables in ProblemCVC3 and ProblemZ3  |  Merged  |
| [#129](https://github.com/SymbolicPathFinder/jpf-symbc/pull/129)             | Witness and String Solving Improvements  |  Merged  |
| [#130](https://github.com/SymbolicPathFinder/jpf-symbc/pull/130)             | Set up timer support in z3, choco and thier variants  |  Merged  |
| [#131](https://github.com/SymbolicPathFinder/jpf-symbc/pull/131)             | Set up sequential solver |  Open |
 

For evaluation, we compared SV-COMP reach-safety results before and after these enhancements. Using only Z3 on the older SPF, the score was **-679**, while with the newly added sequential solver (combining Z3 and Choco) and the bug fixes/features from the above PRs, the score improved to **438**. This demonstrates a significant positive impact of the solver portfolio support on SPF’s verification capabilities. The detailed **results comparison** can be viewed [here](https://gist.github.com/RehanChalana/491ca00aa5631dc3a66b15b3d4058650#sv-comp-results-comparison).

**Mentors**: **Elena Sherman** ([Elena Sherman](https://www.boisestate.edu/coen-cs/people/faculty/elena-sherman)), **Soha Hussein** ([Soha Hussein](https://www.linkedin.com/in/soha-h-4baa81114/)), 
<br>

## Contributions

The project progressed through several phases, beginning with the initial setup of solvers and bug fixes, followed by a comparative evaluation of solver capabilities. Building on these foundations, I implemented a sequential solver, enhanced witness generation, and began work on parallel solving support. The following sections describe these steps in detail, highlighting the technical challenges encountered, the fixes and improvements contributed and demonstrate how these changes strengthened SPF’s performance in SV-COMP benchmarks.


### 1. Initial Setup and Solver Bug Fixes  

The project began with me getting familiar with the SPF codebase and setting up SV-COMP benchmarks to run with three solvers: **Z3**, **Choco**, and **CVC3**. During this process, I noticed contradictions and incorrect behavior across all three solvers. After investigating, I identified and fixed the following issues:  

1. **Choco integer range issue** – Choco only works reliably within a restricted integer range (`Integer.MIN_VALUE / 100` to `Integer.MAX_VALUE / 100`). SPF was originally using the full integer range, causing overflow and underflow. I fixed this by restricting Choco to its safe range and raising clear exceptions when it is misused.  

2. **Parsing issue in Z3 and CVC3** – When double variables were being sent to Z3 and CVC3, Java’s default `toString()` formatting sometimes converted them into scientific notation (e.g., `1.0E-10` instead of `0.0000000001`). Since the solvers did not accept this format, it led to parsing errors. I fixed this by converting double values into plain decimal strings before sending them as queries.  

3. **Incorrect default for double symbolic variables** – SPF was using `Double.MIN_VALUE` as the default when `symbolic.min_double` was not configured in the JPF file. However, `Double.MIN_VALUE` represents the **smallest positive value** (4.9E-324), not the most negative value. I corrected this by changing the default to `-Double.MAX_VALUE`, ensuring the proper range for symbolic doubles.  

(1) was addressed in [PR #121](https://github.com/SymbolicPathFinder/jpf-symbc/pull/121), while both (2) and (3) were addressed in [PR #123](https://github.com/SymbolicPathFinder/jpf-symbc/pull/123).


> **Note:** Despite these fixes, some contradictions between **Z3** and **Choco** still remain, which are documented in the *Future/Pending Work* section.


### 2. Running Multiple Solvers
After addressing the issues mentioned above, I carried out a deeper evaluation of all three solvers. Two solver combinations were initially considered: Z3 + CVC3 and Z3 + Choco. It was observed that CVC3 and Z3 overlapped significantly, with Z3 always able to solve everything CVC3 could and more. CVC3 returned a higher number of unknown results, making it less reliable as a portfolio partner. In contrast, Z3 and Choco complemented each other well, since each solver could handle different types of benchmarks and constraints. For instance, Choco can handle mathematical functions such as `Math.sin`, `Math.cos`, and `Math.pow`, which are not supported in Z3’s SPF integration.

A comparison of the results compiled for SV-COMP is presented in the table below.


| Metric               | SPF 3.0 (Z3) | SPF 3.0 (CVC3) | SPF 3.0 (Choco) |
|---------------------|:---------------:|:------------:|:---------------:|         
| Total Files          | 674           | 674           | 674             |
| Correct              | 498           | 458           | 465             | 
| - Correct True       | 213           | 198           | 187             |
| - Correct False      | 285           | 260           | 278             | 
| Incorrect            | 19            | 16            | 26              |
| - Incorrect True     | 11            | 8             | 10              |
| - Incorrect False    | 8             | 8             | 16              |
| Unknown              | 157           | 200           | 183             |
| Score (max 927)      | 231           | 272           | 76              |
   
Based on this evaluation, Z3 and Choco were selected as the primary solvers for the portfolio.

> [!NOTE] 
> All SV-COMP runs , the exact configuration used and results are available at [spf-benchmark-runs](https://github.com/RehanChalana/spf-benchmark-runs).

### 3. Sequential Solver Implementation  

Before moving on to parallel solving, we decided to first implement a **sequential solver**. This approach attempts to parse and solve a given `PathCondition` sequentially using all selected solvers in a predefined order. As soon as one solver produces a valid **SAT** or **UNSAT** result, the process breaks out of the loop and continues execution. If no solver is able to solve a `PathCondition` a `NoSolverSucceededException` exception is raised and an 'UNKNOWN' is returned to SV-COMP results. 

This sequential approach served two purposes:  
- It demonstrated the **practical benefits of combining multiple solvers**, since different solvers succeed on different constraint types.  
- It provided a solid alternative to parallel solving for the solver-portfolio.  

To support this, we introduced per-solver timeouts. Specifically, we set up a timer for **Choco** and **Z3**, with a default timeout of **5 seconds** for each solver to attempt solving a `PathCondition`. This was made configurable via a new `.jpf` configuration option: `symbolic.dp_timeout_ms`.


If this option is not set, Choco and Z3 use the 5-second default.  

Finally, we completed the implementation of the sequential solver: it iterates over all solvers in order and terminates as soon as one returns a valid result.  

> [!NOTE] 
> Due to Choco’s limited integer range, it is more suitable for **validation tasks** (where we expect to find counterexamples / SAT results). For **verification tasks** (where the expected outcome is UNSAT), Choco’s results cannot be fully trusted. Therefore, **Choco’s UNSAT on a PathCondition is treated as `unknown`** in our implementation and we relay on Z3 to solve that `PathCondition`. If Z3 also fails `UNKNOWN` is returned to SV-COMP.  

The sequential solver, combined with the earlier bug fixes, significantly improved SPF’s **SV-COMP score**. The detailed **results comparison** can be viewed [here](https://gist.github.com/RehanChalana/491ca00aa5631dc3a66b15b3d4058650#sv-comp-results-comparison).

This section corresponds to [PR #131](https://github.com/SymbolicPathFinder/jpf-symbc/pull/131), which introduced the sequential solver in SPF and [PR #130](https://github.com/SymbolicPathFinder/jpf-symbc/pull/130) in which timeouts for z3, z3-variants and choco were setup.

### 4. Witness Generation Testing and Improvements  

SPF generates **violation witness**, formally represented in **GraphML**, to provide verifiable evidence of program properties. A **violation witness** guides the verifier along an error path to demonstrate a safety property violation, while a **correctness witness** provides invariants as hints to help prove program correctness.  

I began testing the witness generation in SPF with **Choco** and **Z3**, and validating them using [**wit4java**](https://github.com/wit4java/wit4java) and [**gwit**](https://zenodo.org/records/10059567). I noticed that many witnesses could not be validated. Upon further investigation, I discovered that [**Java Ranger**](https://github.com/vaibhavbsharma/java-ranger) (a fork of SPF that adds *path-merging via veritesting*) already contained several witness generation and string-solving improvements that were directly applicable to SPF, since the core design is shared.  

To bring these benefits into SPF, I cherry-picked relevant commits from Java Ranger. These included:  

1. **Improved witness assumptions** 
   - using program variable names in assumptions instead of symbolic names.  
2. **String handling improvements** –  
   - Added support symbolic string of larger sizes.
   - Added support for `String.valueOf`, `StringBuilder.length`, and string length constraints.  
   - Sound support for `substring`, symbolic `Character.toUpperCase` / `toLowerCase`, and `Character.isLetter`.   
 
After merging these improvements, **witness generation is now working reliably across Z3, Choco, and the sequential solver**. Out of more than 674 Reach Safety benchmarks, only 3 still fail witness validation, which will be addressed as part of future work.

These contributions were made in [PR #129](https://github.com/SymbolicPathFinder/jpf-symbc/pull/129).

### 5. Parallel Solver Implementation  

As of writing this report, the **parallel solver** is still a work in progress. The key idea is to leverage Java’s `ExecutorService` with a **fixed-size thread pool**, where the pool size equals the number of solvers selected in the `symbolic.dp` configuration. Each solver task runs in a **separate thread** from this pool.  

Whenever a `PathCondition` needs to be solved, tasks are submitted to the executor, with each task consisting of a solver attempting to parse and solve the condition. The results are then checked in the order the tasks complete.  

As soon as one solver returns a valid **SAT** or **UNSAT** result, that result is used, and all remaining solver tasks are cancelled if they have not yet finished executing.  

> **Note:** As before, Choco’s UNSAT results are treated as `unknown` due to its limited integer range. This behavior is preserved in the parallel solver as well.  

To support this, I introduced a new configuration option in the `.jpf` file: `symbolic.dp_parallel_mode`.

When enabled, this config switches SPF to parallel solving mode. 

## SV-COMP Results Comparison 

We compared the SV-COMP results from the baseline SPF 2.0 (using Z3 only) with SPF 3.0, where bug fixes and sequential solver improvements were introduced. In SPF 3.0, string solving (via Z3str3) was also enabled, which was not part of the default SPF 2.0 configuration. With these changes, the Z3 + Choco sequential solver showed a clear improvement in correctness and a notable increase in the overall score.

| Metric               | SPF 2.0 (Z3) | SPF 3.0 (Sequential Solver: Z3 + Choco) |
|---------------------|:---------------:|:-----------------------------------------:|
| Total Files          | 674           | 674                                     |
| Correct              | 503           | 509                                     |
| - Correct True       | 226           | 217                                     |
| - Correct False      | 277           | 292                                     |
| Incorrect            | 48            | 9                                       |
| - Incorrect True     | 40            | 9                                       |
| - Incorrect False    | 8             | 0                                       |
| Unknown              | 123           | 156                                     |
| Score (max 927)      | -679          | 438                                     |

> [!NOTE] 
> All SV-COMP runs , the exact configuration used and results are available at [spf-benchmark-runs](https://github.com/RehanChalana/spf-benchmark-runs).

## Pending Work / Future Improvements

### A. Solver-Portfolio Project Improvements

1. **Solver Prioritization in Sequential Solving**  
   Currently, the sequential solver executes solvers in a fixed predefined order. A major future improvement is to introduce **dynamic solver prioritization**. The idea is to leverage data collected from solving previous path conditions (PCs) to adjust solver order at runtime. This data can be stored in the **PCChoiceGenerator**, allowing SPF to track solver performance across executions.  
   Possible heuristics for determining priority include:  
   - The solver that solved the most PCs successfully.  
   - The solver that solved a recent PC in the shortest time.  
   - The solver that most recently returned a valid result.  

   By adapting the order dynamically, we aim to reduce solving time and improve the overall efficiency of the sequential portfolio solver.

2. **Reducing and Handling Unknown Results**  
   A core motivation of the solver-portfolio project is to reduce the number of `UNKNOWN` results. Since different solvers are capable of handling different types of constraints, combining them already decreases the chance of a PC being unsolved. However, there are still situations where **no solver can return a definite answer**.  

   Currently, SPF treats both normal path feasibility checks and assertion queries in the same way—both are just PathConditions. If none of the solvers return an answer, SPF simply crashes or produces an `UNKNOWN`. 

   To address this, we first need to **distinguish between PathConditions and AssertionQueries**. An assertion query should always yield a **definitive result (TRUE/FALSE)**, since its purpose is to validate program correctness. PathConditions, however, can be handled more flexibly.  

   The proposed improvement is to introduce a new **result object** that can represent three possible outcomes instead of just a boolean as a result of solving a PathCondition:  
   - **SAT / TRUE** – the constraint is satisfiable.  
   - **UNSAT / FALSE** – the constraint is unsatisfiable.  
   - **UNKNOWN** – no solver was able to decide.  

   With this richer result, SPF can support two user-selectable modes of exploration for normal PathConditions:  
   - **Over-approximating mode:** Treats `UNKNOWN` as `TRUE`, allowing SPF to continue exploring paths that might be feasible.  
   - **Under-approximating mode:** Treats `UNKNOWN` as `FALSE`, pruning paths that cannot be confirmed as feasible.  

   **For assertion queries, however, correctness must not be compromised**. If all solvers returns `UNKNOWN` for an assertion query, SPF will still crash/throw an exception, since a definite `TRUE/FALSE` result is required to ensure soundness.  
   
3. **Cross-Verification of Choco Results Using Z3**  
   Choco works with **bounded integer ranges** (from `Integer.MIN_VALUE / 100` to `Integer.MAX_VALUE / 100`), which are smaller than Java’s full `int` range (`-2,147,483,648` to `2,147,483,647`). As a result, Choco may sometimes report a PathCondition as **SAT**, but the solution may not hold when considering the entire Java `int` domain.  

   To handle this, we propose a **cross-verification mechanism**:  
   - When Choco reports SAT, we extract the **model (variable assignments)** from Choco.  
   - This model is then checked with Z3 against the PathCondition, ensuring correctness within Java’s full `int` range.  
   - If Z3 confirms the model, the SAT result is valid. If not, we can reclassify the result as `UNKNOWN`.  

   This ensures that the solver-portfolio produces **sound results within Java’s semantics**.



### B. General SPF Improvements

1. **Witness Generation Improvements**  
   Although merging all the commits from Java Ranger significantly improved witness generation in SPF, some SV-Benchmarks still fail to produce valid witnesses. In particular, the following benchmarks could not be validated and require further debugging:  

   - `jbmc-regression/StringValueOf02`  
   - `jbmc-regression/StringValueOf03`  
   - `jbmc-regression/StringValueOf04`  

   Addressing these cases will ensure more **robust and complete witness generation**, further aligning SPF with SV-COMP standards.

2. **Resolving Pending Contradictions Between Z3 and Choco**  
There are still some contradictions observed between the results reported by **Z3** and **Choco** for certain `PathCondition`s. These inconsistencies need to be systematically investigated and resolved to ensure consistent and reliable solver outcomes within **SPF**.  

   To reproduce and analyze these contradictions, the following benchmarks should be checked:

      - `jayhorn-recursive/Addition`
      - `jayhorn-recursive/SatAckermann01`
      - `jayhorn-recursive/SatAckermann02`
      - `jayhorn-recursive/SatAckermann03`
      - `jayhorn-recursive/SatAddition01`
      - `jayhorn-recursive/SatEvenOdd01`
      - `jayhorn-recursive/SatFibonacci01`
      - `jayhorn-recursive/SatFibonacci03`
      - `jayhorn-recursive/SatGcd`
      - `jayhorn-recursive/SatHanoi01`
      - `jayhorn-recursive/SatMccarthy91`
      - `jayhorn-recursive/SatMultCommutative01`
      - `jayhorn-recursive/UnsatAckermann01`
      - `jayhorn-recursive/UnsatAddition02`
      - `jayhorn-recursive/UnsatFibonacci01`
      - `jayhorn-recursive/UnsatFibonacci02`
      - `jbmc-regression/lookupswitch1`
      - `jbmc-regression/tableswitch1`

> **Note:**
To reproduce these contradictions, instead of breaking as soon as one solver (e.g., Z3 or Choco) returns a valid result, one should wait and collect the results from **both solvers** for the same `PathCondition` and then compare them. This ensures that any inconsistencies between solver outcomes can be systematically observed.


3. **Things That Need to Be Checked**

   There are some legacy or incomplete solver-related components in the codebase that need clarification:

   - In [`IFEQ.java`](https://github.com/SymbolicPathFinder/jpf-symbc/blob/sv-comp/jpf-symbc/src/main/gov/nasa/jpf/symbc/bytecode/IFEQ.java) (line 56) and , there are hacks/fixes intended for an `"omega"` solver, but no corresponding `Problem` class exists. It’s unclear whether the Omega solver is still supported—if not, these modifications appear to be dead code and may be removed.
   - The classes [`ProblemCompare`](https://github.com/SymbolicPathFinder/jpf-symbc/blob/sv-comp/jpf-symbc/src/main/gov/nasa/jpf/symbc/numeric/solvers/ProblemCompare.java) and [`DebugSolvers`](https://github.com/SymbolicPathFinder/jpf-symbc/blob/sv-comp/jpf-symbc/src/main/gov/nasa/jpf/symbc/numeric/solvers/DebugSolvers.java), which correspond to the `"compare"` and `"debug"` modes for `symbolic.dp` config. They require updates to become functional or should be deprecated if no longer relevant.

   These components should either be properly fixed and supported or removed to declutter the codebase.


 


<br>

## Acknowledgement
I would like to sincerely thank my mentors, Soha Hussein and Elena Sherman, for their guidance and support throughout this project, as well as the entire theJPFTeam organization for giving me the opportunity to learn and contribute. This experience has been truly enriching, and I look forward to continuing my involvement with the community. I am also grateful to the Google Summer of Code team for providing this wonderful platform.