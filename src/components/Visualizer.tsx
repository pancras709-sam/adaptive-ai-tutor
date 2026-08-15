import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, SkipForward, Plus, Trash2, Search, ArrowRight, Layers, Database, BarChart3, Shuffle, Info, CheckCircle2, ChevronRight } from 'lucide-react';
import { SkillLevel } from '../types';

interface VisualizerProps {
  type?: 'array' | 'search' | 'sort' | 'stack' | 'queue' | 'linked-list' | 'tree' | 'recursion' | 'complexity';
  topicTitle: string;
  level?: SkillLevel;
}

export const Visualizer: React.FC<VisualizerProps> = ({
  type = 'array',
  topicTitle,
  level = 'Beginner',
}) => {
  // Determine active visualizer mode based on prop or title heuristics
  const effectiveType = type || (
    topicTitle.toLowerCase().includes('sort') ? 'sort' :
    topicTitle.toLowerCase().includes('search') ? 'search' :
    topicTitle.toLowerCase().includes('stack') ? 'stack' :
    topicTitle.toLowerCase().includes('queue') ? 'queue' :
    topicTitle.toLowerCase().includes('tree') ? 'tree' :
    topicTitle.toLowerCase().includes('linked') ? 'linked-list' :
    topicTitle.toLowerCase().includes('recur') ? 'recursion' :
    topicTitle.toLowerCase().includes('complex') ? 'complexity' : 'array'
  );

  return (
    <div id="visualizer-container" className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 text-slate-100 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            {effectiveType === 'sort' && <BarChart3 className="w-5 h-5" />}
            {effectiveType === 'search' && <Search className="w-5 h-5" />}
            {effectiveType === 'stack' && <Layers className="w-5 h-5" />}
            {effectiveType === 'queue' && <ArrowRight className="w-5 h-5" />}
            {effectiveType === 'linked-list' && <Database className="w-5 h-5" />}
            {effectiveType === 'array' && <Database className="w-5 h-5" />}
            {effectiveType === 'tree' && <Database className="w-5 h-5" />}
            {effectiveType === 'recursion' && <Layers className="w-5 h-5" />}
            {effectiveType === 'complexity' && <BarChart3 className="w-5 h-5" />}
          </div>
          <div>
            <h3 className="font-semibold text-white text-base sm:text-lg flex items-center gap-2">
              <span>Interactive {effectiveType.charAt(0).toUpperCase() + effectiveType.slice(1)} Visualizer</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono">
                Level: {level}
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              {level === 'Beginner' ? 'Step-by-step visual animation with intuitive numbered boxes' :
               level === 'Intermediate' ? 'Observe memory state, pointer updates & operation costs' :
               'Analyze pointer mutations, invariant checks & algorithmic trade-offs'}
            </p>
          </div>
        </div>
      </div>

      {/* Visualizer Body */}
      <div className="mt-5">
        {effectiveType === 'array' && <ArrayVisualizer level={level} />}
        {effectiveType === 'search' && <SearchVisualizer level={level} />}
        {effectiveType === 'sort' && <SortVisualizer level={level} />}
        {effectiveType === 'stack' && <StackVisualizer level={level} />}
        {effectiveType === 'queue' && <QueueVisualizer level={level} />}
        {effectiveType === 'linked-list' && <LinkedListVisualizer level={level} />}
        {effectiveType === 'tree' && <TreeVisualizer level={level} />}
        {effectiveType === 'recursion' && <RecursionVisualizer level={level} />}
        {effectiveType === 'complexity' && <ComplexityVisualizer level={level} />}
      </div>
    </div>
  );
};

/* =========================================================================
   1. ARRAY / LIST VISUALIZER
   ========================================================================= */
const ArrayVisualizer: React.FC<{ level: SkillLevel }> = ({ level }) => {
  const [array, setArray] = useState<number[]>([10, 20, 30, 40, 50]);
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('Array ready with 5 contiguous elements. Indexing starts at 0.');
  const [inputValue, setInputValue] = useState<string>('60');
  const [accessIndex, setAccessIndex] = useState<string>('2');
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const handleAccess = () => {
    const idx = parseInt(accessIndex, 10);
    if (isNaN(idx) || idx < 0 || idx >= array.length) {
      setStatusMessage(`Index ${accessIndex} out of bounds! Valid range is 0 to ${array.length - 1}.`);
      setHighlightIndex(null);
      return;
    }
    setHighlightIndex(idx);
    setStatusMessage(`Direct O(1) Memory Access: array[${idx}] = ${array[idx]}. Memory Offset = BaseAddress + (${idx} * ElementSize).`);
  };

  const handleAppend = () => {
    const val = parseInt(inputValue, 10);
    if (isNaN(val)) return;
    if (array.length >= 8) {
      setStatusMessage('Array max capacity (8) reached for visual demonstration.');
      return;
    }
    const newArr = [...array, val];
    setArray(newArr);
    setHighlightIndex(newArr.length - 1);
    setStatusMessage(`Appended ${val} at index ${newArr.length - 1}. (O(1) amortized time).`);
  };

  const handleDelete = (idx: number) => {
    if (array.length <= 1) {
      setStatusMessage('Array must have at least 1 element.');
      return;
    }
    const val = array[idx];
    const newArr = array.filter((_, i) => i !== idx);
    setArray(newArr);
    setHighlightIndex(null);
    setStatusMessage(`Deleted element ${val} at index ${idx}. Remaining elements shifted left (O(n) time).`);
  };

  const handleTraverse = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setStatusMessage('Starting linear array scan (O(n))...');

    for (let i = 0; i < array.length; i++) {
      setHighlightIndex(i);
      setStatusMessage(`Visiting index ${i}: Value = ${array[i]}`);
      await new Promise(r => setTimeout(r, 600));
    }

    setStatusMessage(`Traversal complete! Visited all ${array.length} elements in O(n) time.`);
    setIsAnimating(false);
  };

  return (
    <div className="space-y-5">
      {/* Visual Memory Blocks */}
      <div className="p-6 bg-slate-950/60 border border-slate-800 rounded-xl overflow-x-auto">
        <div className="text-xs font-mono text-slate-400 mb-3 flex items-center justify-between">
          <span>HEAP / CONTIGUOUS MEMORY LAYOUT</span>
          <span>Length: {array.length} | Capacity: 8</span>
        </div>

        <div className="flex items-center justify-center gap-2 sm:gap-3 py-4 min-w-[320px]">
          {array.map((val, idx) => {
            const isSelected = highlightIndex === idx;
            return (
              <div key={idx} className="flex flex-col items-center gap-1.5 transition-all">
                {/* Value Box */}
                <div
                  id={`array-cell-${idx}`}
                  onClick={() => {
                    setHighlightIndex(idx);
                    setAccessIndex(idx.toString());
                    setStatusMessage(`Selected index ${idx}: array[${idx}] = ${val}`);
                  }}
                  className={`w-12 h-14 sm:w-16 sm:h-16 rounded-xl flex flex-col items-center justify-center font-mono font-bold text-base sm:text-lg cursor-pointer transition-all duration-300 shadow-md ${
                    isSelected
                      ? 'bg-indigo-600 text-white scale-110 ring-4 ring-indigo-400/40 shadow-indigo-500/30'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700'
                  }`}
                >
                  <span>{val}</span>
                  <span className="text-[10px] font-normal opacity-70">
                    {level === 'Advanced' ? `+${idx * 4}B` : `val`}
                  </span>
                </div>

                {/* Index Label */}
                <div className="text-center font-mono">
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    isSelected ? 'bg-indigo-500/20 text-indigo-300 font-bold' : 'text-slate-400'
                  }`}>
                    [{idx}]
                  </span>
                </div>

                {/* Delete Mini Button */}
                <button
                  onClick={() => handleDelete(idx)}
                  disabled={isAnimating}
                  title={`Delete index ${idx}`}
                  className="opacity-40 hover:opacity-100 p-1 text-rose-400 hover:text-rose-300 transition-opacity"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dynamic Narration / Status */}
      <div className="flex items-start gap-2.5 p-3 rounded-lg bg-indigo-950/30 border border-indigo-900/40 text-indigo-200 text-xs sm:text-sm">
        <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
        <p className="font-mono">{statusMessage}</p>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        {/* Access by Index */}
        <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 flex flex-col gap-2">
          <label className="text-xs text-slate-300 font-medium">Access Index (O(1))</label>
          <div className="flex gap-2">
            <input
              type="number"
              min="0"
              max={array.length - 1}
              value={accessIndex}
              onChange={(e) => setAccessIndex(e.target.value)}
              className="w-16 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={handleAccess}
              disabled={isAnimating}
              className="flex-1 px-3 py-1 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold transition-colors"
            >
              Get Element
            </button>
          </div>
        </div>

        {/* Append Value */}
        <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 flex flex-col gap-2">
          <label className="text-xs text-slate-300 font-medium">Append Value</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-16 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={handleAppend}
              disabled={isAnimating || array.length >= 8}
              className="flex-1 px-3 py-1 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Append
            </button>
          </div>
        </div>

        {/* Scan / Traverse */}
        <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 flex flex-col gap-2">
          <label className="text-xs text-slate-300 font-medium">Sequential Traversal</label>
          <button
            onClick={handleTraverse}
            disabled={isAnimating}
            className="w-full py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-white rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5 text-indigo-400" />
            {isAnimating ? 'Scanning...' : 'Animate Traversal O(n)'}
          </button>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   2. SEARCHING VISUALIZER (Linear vs Binary Search)
   ========================================================================= */
const SearchVisualizer: React.FC<{ level: SkillLevel }> = ({ level }) => {
  const [array] = useState<number[]>([4, 9, 15, 23, 38, 45, 56, 67, 78, 89, 94]);
  const [target, setTarget] = useState<string>('45');
  const [algorithm, setAlgorithm] = useState<'binary' | 'linear'>('binary');
  const [low, setLow] = useState<number | null>(null);
  const [mid, setMid] = useState<number | null>(null);
  const [high, setHigh] = useState<number | null>(null);
  const [foundIndex, setFoundIndex] = useState<number | null>(null);
  const [stepCount, setStepCount] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string>('Select a target number and click "Search" to watch step-by-step.');
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const runSearch = async () => {
    const targetVal = parseInt(target, 10);
    if (isNaN(targetVal)) return;

    setIsRunning(true);
    setFoundIndex(null);
    setStepCount(0);

    if (algorithm === 'binary') {
      let l = 0;
      let r = array.length - 1;
      let step = 0;

      setStatusMessage(`Starting Binary Search for ${targetVal}. Initial range [0 to ${r}].`);
      setLow(l);
      setHigh(r);
      setMid(null);

      await new Promise(res => setTimeout(res, 800));

      while (l <= r) {
        step++;
        setStepCount(step);
        const m = Math.floor((l + r) / 2);
        setLow(l);
        setHigh(r);
        setMid(m);

        setStatusMessage(`Step ${step}: Checking mid index ${m} (value: ${array[m]}). Compare ${targetVal} vs ${array[m]}.`);
        await new Promise(res => setTimeout(res, 1000));

        if (array[m] === targetVal) {
          setFoundIndex(m);
          setStatusMessage(`Target ${targetVal} FOUND at index ${m} in only ${step} steps! (O(log n) efficiency).`);
          setIsRunning(false);
          return;
        } else if (array[m] < targetVal) {
          setStatusMessage(`${targetVal} > ${array[m]}: Discarding left half. Moving low = ${m + 1}.`);
          l = m + 1;
        } else {
          setStatusMessage(`${targetVal} < ${array[m]}: Discarding right half. Moving high = ${m - 1}.`);
          r = m - 1;
        }
        await new Promise(res => setTimeout(res, 800));
      }

      setStatusMessage(`Target ${targetVal} not found in array after ${step} steps.`);
      setLow(null);
      setHigh(null);
      setMid(null);
      setIsRunning(false);
    } else {
      // Linear Search
      setStatusMessage(`Starting Linear Search for ${targetVal} from index 0.`);
      for (let i = 0; i < array.length; i++) {
        setStepCount(i + 1);
        setMid(i);
        setLow(null);
        setHigh(null);
        setStatusMessage(`Step ${i + 1}: Checking array[${i}] = ${array[i]}.`);
        await new Promise(res => setTimeout(res, 600));

        if (array[i] === targetVal) {
          setFoundIndex(i);
          setStatusMessage(`Target ${targetVal} FOUND at index ${i} after ${i + 1} comparisons (O(n) time).`);
          setIsRunning(false);
          return;
        }
      }
      setStatusMessage(`Target ${targetVal} not found in entire array (${array.length} comparisons).`);
      setIsRunning(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-800/70 rounded-xl border border-slate-700">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAlgorithm('binary')}
            disabled={isRunning}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              algorithm === 'binary' ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            Binary Search O(log n)
          </button>
          <button
            onClick={() => setAlgorithm('linear')}
            disabled={isRunning}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              algorithm === 'linear' ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            Linear Search O(n)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-400">Target:</label>
          <input
            type="number"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="w-16 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-sm font-mono text-white text-center focus:outline-none focus:border-indigo-500"
          />
          <button
            onClick={runSearch}
            disabled={isRunning}
            className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Play className="w-3.5 h-3.5" /> Search
          </button>
        </div>
      </div>

      {/* Sorted Array Render */}
      <div className="p-6 bg-slate-950/60 border border-slate-800 rounded-xl overflow-x-auto">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
          <span>SORTED DATASET</span>
          <span>Comparisons: {stepCount}</span>
        </div>

        <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 py-6 min-w-[400px]">
          {array.map((val, idx) => {
            const isMid = mid === idx;
            const isLow = low === idx;
            const isHigh = high === idx;
            const isFound = foundIndex === idx;
            const isOutOfRange = algorithm === 'binary' && low !== null && high !== null && (idx < low || idx > high);

            return (
              <div key={idx} className="flex flex-col items-center gap-1 transition-all">
                {/* Pointer tags */}
                <div className="h-5 flex items-center justify-center text-[10px] font-mono font-bold">
                  {isFound && <span className="text-emerald-400 animate-bounce">MATCH</span>}
                  {!isFound && isMid && <span className="text-amber-400">MID</span>}
                  {!isFound && isLow && !isMid && <span className="text-blue-400">LOW</span>}
                  {!isFound && isHigh && !isMid && <span className="text-rose-400">HIGH</span>}
                </div>

                {/* Box */}
                <div
                  className={`w-10 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center font-mono font-bold text-sm sm:text-base transition-all duration-300 shadow ${
                    isFound
                      ? 'bg-emerald-600 text-white scale-110 ring-4 ring-emerald-400/40'
                      : isMid
                      ? 'bg-amber-500 text-slate-950 scale-105 ring-2 ring-amber-300'
                      : isOutOfRange
                      ? 'bg-slate-900 text-slate-600 opacity-30 border border-slate-800'
                      : 'bg-slate-800 text-slate-200 border border-slate-700'
                  }`}
                >
                  {val}
                </div>

                {/* Index */}
                <span className="text-[11px] font-mono text-slate-400">[{idx}]</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Narrative */}
      <div className="flex items-start gap-2.5 p-3 rounded-lg bg-indigo-950/30 border border-indigo-900/40 text-indigo-200 text-xs sm:text-sm">
        <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
        <p className="font-mono">{statusMessage}</p>
      </div>
    </div>
  );
};

/* =========================================================================
   3. SORTING VISUALIZER (Animated Bars & Swaps)
   ========================================================================= */
const SortVisualizer: React.FC<{ level: SkillLevel }> = ({ level }) => {
  const [array, setArray] = useState<number[]>([45, 12, 85, 32, 89, 39, 69, 22]);
  const [comparing, setComparing] = useState<[number, number] | null>(null);
  const [swapping, setSwapping] = useState<[number, number] | null>(null);
  const [sortedIndices, setSortedIndices] = useState<number[]>([]);
  const [statusMessage, setStatusMessage] = useState<string>('Click "Start Sorting" to visualize Bubble Sort comparisons and swaps.');
  const [isSorting, setIsSorting] = useState<boolean>(false);
  const abortControllerRef = useRef<boolean>(false);

  const resetArray = () => {
    abortControllerRef.current = true;
    setIsSorting(false);
    setArray([45, 12, 85, 32, 89, 39, 69, 22]);
    setComparing(null);
    setSwapping(null);
    setSortedIndices([]);
    setStatusMessage('Array reset. Ready to sort.');
  };

  const randomizeArray = () => {
    abortControllerRef.current = true;
    setIsSorting(false);
    const newArr = Array.from({ length: 8 }, () => Math.floor(Math.random() * 80) + 15);
    setArray(newArr);
    setComparing(null);
    setSwapping(null);
    setSortedIndices([]);
    setStatusMessage('Generated new random array.');
  };

  const bubbleSort = async () => {
    abortControllerRef.current = false;
    setIsSorting(true);
    setSortedIndices([]);
    const arr = [...array];
    const n = arr.length;

    setStatusMessage('Starting Bubble Sort: Adjacent elements are compared and swapped if out of order.');

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (abortControllerRef.current) return;

        setComparing([j, j + 1]);
        setSwapping(null);
        setStatusMessage(`Pass ${i + 1}: Comparing arr[${j}] (${arr[j]}) with arr[${j + 1}] (${arr[j + 1]}).`);
        await new Promise(r => setTimeout(r, 600));

        if (arr[j] > arr[j + 1]) {
          setSwapping([j, j + 1]);
          setStatusMessage(`Swapping: ${arr[j]} > ${arr[j + 1]}.`);
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          setArray([...arr]);
          await new Promise(r => setTimeout(r, 600));
        }
      }
      setSortedIndices(prev => [...prev, n - i - 1]);
    }
    setSortedIndices(Array.from({ length: n }, (_, i) => i));
    setComparing(null);
    setSwapping(null);
    setStatusMessage('Sorting Complete! All elements sorted in ascending order.');
    setIsSorting(false);
  };

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-800/70 rounded-xl border border-slate-700">
        <div className="flex items-center gap-2">
          <button
            onClick={bubbleSort}
            disabled={isSorting}
            className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Play className="w-3.5 h-3.5" /> Start Sorting
          </button>
          <button
            onClick={randomizeArray}
            disabled={isSorting}
            className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors"
          >
            <Shuffle className="w-3.5 h-3.5" /> Randomize
          </button>
          <button
            onClick={resetArray}
            className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="flex items-center gap-1 text-amber-400">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Comparing
          </span>
          <span className="flex items-center gap-1 text-rose-400">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" /> Swapping
          </span>
          <span className="flex items-center gap-1 text-emerald-400">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" /> Sorted
          </span>
        </div>
      </div>

      {/* Bar Chart Representation */}
      <div className="p-6 bg-slate-950/60 border border-slate-800 rounded-xl">
        <div className="flex items-end justify-center gap-3 sm:gap-4 h-48 sm:h-56 pt-6">
          {array.map((val, idx) => {
            const isComp = comparing && (comparing[0] === idx || comparing[1] === idx);
            const isSwap = swapping && (swapping[0] === idx || swapping[1] === idx);
            const isSorted = sortedIndices.includes(idx);

            let barColor = 'bg-slate-700 border-slate-600';
            if (isSwap) barColor = 'bg-rose-500 border-rose-400 shadow-lg shadow-rose-500/30';
            else if (isComp) barColor = 'bg-amber-500 border-amber-400 shadow-lg shadow-amber-500/30';
            else if (isSorted) barColor = 'bg-emerald-500 border-emerald-400';

            return (
              <div key={idx} className="flex flex-col items-center gap-2 flex-1 max-w-[48px] h-full justify-end">
                <span className="text-xs font-mono font-bold text-slate-300">{val}</span>
                <div
                  className={`w-full rounded-t-lg transition-all duration-300 border ${barColor}`}
                  style={{ height: `${Math.max(val * 1.6, 20)}px` }}
                />
                <span className="text-[10px] font-mono text-slate-500">[{idx}]</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Narration */}
      <div className="flex items-start gap-2.5 p-3 rounded-lg bg-indigo-950/30 border border-indigo-900/40 text-indigo-200 text-xs sm:text-sm">
        <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
        <p className="font-mono">{statusMessage}</p>
      </div>
    </div>
  );
};

/* =========================================================================
   4. STACK VISUALIZER (LIFO)
   ========================================================================= */
const StackVisualizer: React.FC<{ level: SkillLevel }> = ({ level }) => {
  const [stack, setStack] = useState<string[]>(['Main', 'Calculate', 'FetchData']);
  const [inputValue, setInputValue] = useState<string>('Process');
  const [statusMessage, setStatusMessage] = useState<string>('Stack operates on Last-In, First-Out (LIFO). Top element is accessed first.');

  const handlePush = () => {
    if (!inputValue.trim()) return;
    if (stack.length >= 6) {
      setStatusMessage('Stack Overflow! Maximum visual capacity reached.');
      return;
    }
    const newStack = [...stack, inputValue.trim()];
    setStack(newStack);
    setStatusMessage(`Pushed "${inputValue.trim()}" onto top of stack (O(1)).`);
    setInputValue('');
  };

  const handlePop = () => {
    if (stack.length === 0) {
      setStatusMessage('Stack Underflow! Stack is empty.');
      return;
    }
    const popped = stack[stack.length - 1];
    setStack(stack.slice(0, -1));
    setStatusMessage(`Popped "${popped}" from top of stack (O(1)).`);
  };

  const handlePeek = () => {
    if (stack.length === 0) {
      setStatusMessage('Stack is empty. Nothing to peek.');
      return;
    }
    setStatusMessage(`Peek: Top element is "${stack[stack.length - 1]}" (O(1) read).`);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Visual Stack Chamber */}
        <div className="p-6 bg-slate-950/60 border border-slate-800 rounded-xl flex flex-col items-center justify-end min-h-[260px] relative">
          <div className="absolute top-3 left-3 text-xs font-mono text-slate-400">
            TOP OF STACK (LIFO)
          </div>

          <div className="w-48 sm:w-56 border-x-4 border-b-4 border-slate-700 rounded-b-xl p-3 flex flex-col-reverse gap-2 bg-slate-900/40">
            {stack.length === 0 ? (
              <div className="py-12 text-center text-xs font-mono text-slate-500">
                [ Empty Stack ]
              </div>
            ) : (
              stack.map((item, idx) => {
                const isTop = idx === stack.length - 1;
                return (
                  <div
                    key={idx}
                    className={`py-2.5 px-3 rounded-lg font-mono text-xs sm:text-sm font-semibold flex items-center justify-between transition-all duration-300 ${
                      isTop
                        ? 'bg-indigo-600 text-white ring-2 ring-indigo-400 shadow-md shadow-indigo-500/20'
                        : 'bg-slate-800 text-slate-200 border border-slate-700'
                    }`}
                  >
                    <span>{item}</span>
                    {isTop && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-800 text-indigo-200">
                        TOP (idx {idx})
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Stack Controls & Theory */}
        <div className="flex flex-col justify-between gap-4">
          <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700 space-y-3">
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Stack Operations</h4>
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Item name"
                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"
              />
              <button
                onClick={handlePush}
                disabled={!inputValue.trim() || stack.length >= 6}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold transition-colors"
              >
                Push
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={handlePop}
                disabled={stack.length === 0}
                className="py-1.5 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold transition-colors"
              >
                Pop()
              </button>
              <button
                onClick={handlePeek}
                disabled={stack.length === 0}
                className="py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs font-semibold transition-colors"
              >
                Peek()
              </button>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-indigo-950/30 border border-indigo-900/40 text-indigo-200 text-xs font-mono">
            {statusMessage}
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   5. QUEUE VISUALIZER (FIFO)
   ========================================================================= */
const QueueVisualizer: React.FC<{ level: SkillLevel }> = ({ level }) => {
  const [queue, setQueue] = useState<string[]>(['User 1', 'User 2', 'User 3']);
  const [inputValue, setInputValue] = useState<string>('User 4');
  const [statusMessage, setStatusMessage] = useState<string>('Queue operates on First-In, First-Out (FIFO). Elements enter at REAR and exit at FRONT.');

  const handleEnqueue = () => {
    if (!inputValue.trim()) return;
    if (queue.length >= 5) {
      setStatusMessage('Queue is full for visual preview.');
      return;
    }
    const newQueue = [...queue, inputValue.trim()];
    setQueue(newQueue);
    setStatusMessage(`Enqueued "${inputValue.trim()}" at REAR (O(1)).`);
    setInputValue(`User ${newQueue.length + 1}`);
  };

  const handleDequeue = () => {
    if (queue.length === 0) {
      setStatusMessage('Queue is empty!');
      return;
    }
    const front = queue[0];
    setQueue(queue.slice(1));
    setStatusMessage(`Dequeued "${front}" from FRONT (O(1)).`);
  };

  return (
    <div className="space-y-5">
      {/* Conveyor Belt Queue */}
      <div className="p-6 bg-slate-950/60 border border-slate-800 rounded-xl overflow-x-auto">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-4">
          <span className="text-emerald-400 font-bold">← FRONT (Exit / Dequeue)</span>
          <span className="text-indigo-400 font-bold">REAR (Entry / Enqueue) ←</span>
        </div>

        <div className="flex items-center justify-center gap-3 py-6 min-w-[360px] border-y-2 border-dashed border-slate-800">
          {queue.length === 0 ? (
            <div className="py-6 text-slate-500 font-mono text-xs">[ Empty Queue ]</div>
          ) : (
            queue.map((item, idx) => {
              const isFront = idx === 0;
              const isRear = idx === queue.length - 1;

              return (
                <div
                  key={idx}
                  className={`px-4 py-3 rounded-xl font-mono text-xs sm:text-sm font-semibold flex flex-col items-center justify-center gap-1 shadow-md transition-all duration-300 ${
                    isFront
                      ? 'bg-emerald-600 text-white ring-2 ring-emerald-400/50'
                      : isRear
                      ? 'bg-indigo-600 text-white ring-2 ring-indigo-400/50'
                      : 'bg-slate-800 text-slate-200 border border-slate-700'
                  }`}
                >
                  <span>{item}</span>
                  <span className="text-[10px] font-normal opacity-75">
                    {isFront ? 'FRONT' : isRear ? 'REAR' : `pos ${idx}`}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-800/70 rounded-xl border border-slate-700">
        <div className="flex items-center gap-2">
          <button
            onClick={handleDequeue}
            disabled={queue.length === 0}
            className="px-4 py-1.5 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold transition-colors"
          >
            Dequeue (Pop Front)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-32 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"
          />
          <button
            onClick={handleEnqueue}
            disabled={!inputValue.trim() || queue.length >= 5}
            className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold transition-colors"
          >
            Enqueue (Push Rear)
          </button>
        </div>
      </div>

      <div className="flex items-start gap-2.5 p-3 rounded-lg bg-indigo-950/30 border border-indigo-900/40 text-indigo-200 text-xs font-mono">
        <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
        <p>{statusMessage}</p>
      </div>
    </div>
  );
};

/* =========================================================================
   6. LINKED LIST VISUALIZER
   ========================================================================= */
const LinkedListVisualizer: React.FC<{ level: SkillLevel }> = ({ level }) => {
  const [nodes, setNodes] = useState<number[]>([12, 99, 37, 45]);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('Singly Linked List: Each node stores data and a reference (pointer) to the next node.');

  const handleTraverse = async () => {
    setStatusMessage('Traversing linked list from HEAD to TAIL...');
    for (let i = 0; i < nodes.length; i++) {
      setActiveIdx(i);
      setStatusMessage(`Visiting Node ${i + 1}: Data = ${nodes[i]}, following next pointer →`);
      await new Promise(r => setTimeout(r, 700));
    }
    setActiveIdx(null);
    setStatusMessage('Reached null terminator. Traversal complete (O(n)).');
  };

  const handleAddHead = () => {
    const val = Math.floor(Math.random() * 90) + 10;
    setNodes([val, ...nodes]);
    setStatusMessage(`Created new node with ${val} and pointed next to old HEAD (O(1)).`);
  };

  const handleAddTail = () => {
    const val = Math.floor(Math.random() * 90) + 10;
    setNodes([...nodes, val]);
    setStatusMessage(`Appended new node ${val} at TAIL.`);
  };

  const handleDeleteHead = () => {
    if (nodes.length <= 1) return;
    setNodes(nodes.slice(1));
    setStatusMessage('Moved HEAD to HEAD.next. Old head collected by Garbage Collector (O(1)).');
  };

  return (
    <div className="space-y-5">
      <div className="p-6 bg-slate-950/60 border border-slate-800 rounded-xl overflow-x-auto">
        <div className="flex items-center justify-center gap-2 sm:gap-3 py-6 min-w-[420px]">
          {nodes.map((val, idx) => {
            const isActive = activeIdx === idx;
            const isHead = idx === 0;
            const isTail = idx === nodes.length - 1;

            return (
              <React.Fragment key={idx}>
                {/* Node */}
                <div className="flex flex-col items-center gap-1.5">
                  <div className="text-[10px] font-mono font-bold h-4">
                    {isHead && <span className="text-emerald-400">HEAD</span>}
                    {isTail && <span className="text-amber-400">TAIL</span>}
                  </div>

                  <div className={`flex rounded-xl overflow-hidden border transition-all duration-300 ${
                    isActive ? 'border-indigo-400 ring-2 ring-indigo-400 scale-105' : 'border-slate-700 bg-slate-800'
                  }`}>
                    <div className="px-3 py-2.5 bg-slate-800 font-mono font-bold text-sm text-white">
                      {val}
                    </div>
                    <div className="px-2.5 py-2.5 bg-slate-900 border-l border-slate-700 text-[10px] font-mono text-indigo-400 flex items-center">
                      *next
                    </div>
                  </div>
                </div>

                {/* Pointer Arrow */}
                <div className="text-slate-500 flex items-center mt-5">
                  <ArrowRight className="w-5 h-5 text-indigo-400" />
                </div>
              </React.Fragment>
            );
          })}

          {/* Null Terminator */}
          <div className="flex flex-col items-center mt-5">
            <span className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-slate-400 text-xs font-mono">
              NULL
            </span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-800/70 rounded-xl border border-slate-700">
        <div className="flex items-center gap-2">
          <button
            onClick={handleAddHead}
            disabled={nodes.length >= 6}
            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition-colors"
          >
            Insert Head O(1)
          </button>
          <button
            onClick={handleAddTail}
            disabled={nodes.length >= 6}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-colors"
          >
            Insert Tail
          </button>
          <button
            onClick={handleDeleteHead}
            disabled={nodes.length <= 1}
            className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-semibold transition-colors"
          >
            Delete Head O(1)
          </button>
        </div>

        <button
          onClick={handleTraverse}
          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
        >
          <Play className="w-3.5 h-3.5 text-indigo-400" /> Traverse O(n)
        </button>
      </div>

      <div className="flex items-start gap-2.5 p-3 rounded-lg bg-indigo-950/30 border border-indigo-900/40 text-indigo-200 text-xs font-mono">
        <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
        <p>{statusMessage}</p>
      </div>
    </div>
  );
};

/* =========================================================================
   7. TREE (BST) VISUALIZER
   ========================================================================= */
const TreeVisualizer: React.FC<{ level: SkillLevel }> = ({ level }) => {
  const [searchVal, setSearchVal] = useState<string>('20');
  const [visitedNodes, setVisitedNodes] = useState<number[]>([]);
  const [statusMessage, setStatusMessage] = useState<string>('Binary Search Tree (BST): Left child < Parent < Right child.');

  const handleSearch = async () => {
    const val = parseInt(searchVal, 10);
    if (isNaN(val)) return;

    setVisitedNodes([]);
    setStatusMessage(`Searching for ${val} in BST...`);

    const path = [50];
    if (val < 50) {
      path.push(30);
      if (val < 30) path.push(20);
      else if (val > 30) path.push(40);
    } else if (val > 50) {
      path.push(70);
      if (val < 70) path.push(60);
      else if (val > 70) path.push(80);
    }

    for (const nodeVal of path) {
      setVisitedNodes(prev => [...prev, nodeVal]);
      setStatusMessage(`Inspecting node ${nodeVal}: ${val === nodeVal ? 'MATCH FOUND!' : val < nodeVal ? `${val} < ${nodeVal}, going LEFT` : `${val} > ${nodeVal}, going RIGHT`}`);
      await new Promise(r => setTimeout(r, 800));
    }
  };

  return (
    <div className="space-y-5">
      <div className="p-6 bg-slate-950/60 border border-slate-800 rounded-xl flex flex-col items-center">
        {/* Level 1: Root */}
        <div className="flex justify-center mb-6">
          <TreeNode val={50} isVisited={visitedNodes.includes(50)} isRoot />
        </div>

        {/* Level 2 */}
        <div className="flex justify-around w-full max-w-sm mb-6">
          <TreeNode val={30} isVisited={visitedNodes.includes(30)} />
          <TreeNode val={70} isVisited={visitedNodes.includes(70)} />
        </div>

        {/* Level 3 */}
        <div className="flex justify-between w-full max-w-md">
          <TreeNode val={20} isVisited={visitedNodes.includes(20)} />
          <TreeNode val={40} isVisited={visitedNodes.includes(40)} />
          <TreeNode val={60} isVisited={visitedNodes.includes(60)} />
          <TreeNode val={80} isVisited={visitedNodes.includes(80)} />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 p-3 bg-slate-800/70 rounded-xl border border-slate-700">
        <label className="text-xs text-slate-300">Find in BST:</label>
        <select
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-mono text-white"
        >
          <option value="20">20 (Left-Left)</option>
          <option value="40">40 (Left-Right)</option>
          <option value="50">50 (Root)</option>
          <option value="60">60 (Right-Left)</option>
          <option value="80">80 (Right-Right)</option>
        </select>
        <button
          onClick={handleSearch}
          className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-colors"
        >
          Animate BST Search O(log n)
        </button>
      </div>

      <div className="flex items-start gap-2.5 p-3 rounded-lg bg-indigo-950/30 border border-indigo-900/40 text-indigo-200 text-xs font-mono">
        <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
        <p>{statusMessage}</p>
      </div>
    </div>
  );
};

const TreeNode: React.FC<{ val: number; isVisited: boolean; isRoot?: boolean }> = ({ val, isVisited, isRoot }) => (
  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-mono font-bold text-sm transition-all duration-300 shadow ${
    isVisited
      ? 'bg-emerald-500 text-slate-950 ring-4 ring-emerald-300 scale-110'
      : isRoot
      ? 'bg-indigo-700 text-white border-2 border-indigo-400'
      : 'bg-slate-800 text-slate-200 border border-slate-700'
  }`}>
    {val}
  </div>
);

/* =========================================================================
   8. RECURSION CALL STACK VISUALIZER
   ========================================================================= */
const RecursionVisualizer: React.FC<{ level: SkillLevel }> = ({ level }) => {
  const [callStack, setCallStack] = useState<{ func: string; status: 'calling' | 'returned'; val?: number }[]>([]);
  const [statusMessage, setStatusMessage] = useState<string>('Visualize factorial(4) call stack frame allocation and return value resolution.');
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const runFactorial = async () => {
    setIsRunning(true);
    setCallStack([]);
    setStatusMessage('Calling factorial(4)... adding stack frame.');

    const steps = [
      { func: 'factorial(4)', status: 'calling' as const },
      { func: 'factorial(3)', status: 'calling' as const },
      { func: 'factorial(2)', status: 'calling' as const },
      { func: 'factorial(1) [Base Case!]', status: 'returned' as const, val: 1 },
    ];

    for (const step of steps) {
      setCallStack(prev => [...prev, step]);
      await new Promise(r => setTimeout(r, 700));
    }

    setStatusMessage('Base case reached! Returning values back up the call stack...');
    await new Promise(r => setTimeout(r, 700));

    setCallStack([
      { func: 'factorial(4) -> 4 * 6 = 24', status: 'returned', val: 24 },
      { func: 'factorial(3) -> 3 * 2 = 6', status: 'returned', val: 6 },
      { func: 'factorial(2) -> 2 * 1 = 2', status: 'returned', val: 2 },
      { func: 'factorial(1) -> 1', status: 'returned', val: 1 },
    ]);

    setStatusMessage('Factorial(4) evaluated to 24. Stack frames cleared.');
    setIsRunning(false);
  };

  return (
    <div className="space-y-5">
      <div className="p-6 bg-slate-950/60 border border-slate-800 rounded-xl min-h-[220px] flex flex-col justify-end">
        <div className="text-xs font-mono text-slate-400 mb-3">JVM / PYTHON RUNTIME CALL STACK FRAMES</div>
        <div className="flex flex-col-reverse gap-2 max-w-md mx-auto w-full">
          {callStack.length === 0 ? (
            <div className="text-center text-xs font-mono text-slate-500 py-8">[ Stack Idle ]</div>
          ) : (
            callStack.map((frame, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg font-mono text-xs sm:text-sm font-semibold flex items-center justify-between border transition-all ${
                  frame.status === 'returned'
                    ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
                    : 'bg-indigo-950/70 border-indigo-500/50 text-indigo-200 animate-pulse'
                }`}
              >
                <span>{frame.func}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-300">
                  Frame #{idx + 1}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 p-3 bg-slate-800/70 rounded-xl border border-slate-700">
        <button
          onClick={runFactorial}
          disabled={isRunning}
          className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
        >
          <Play className="w-3.5 h-3.5" /> Animate Factorial(4) Call Stack
        </button>
        <span className="text-xs text-slate-400 font-mono">Max Depth: 4 frames</span>
      </div>

      <div className="flex items-start gap-2.5 p-3 rounded-lg bg-indigo-950/30 border border-indigo-900/40 text-indigo-200 text-xs font-mono">
        <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
        <p>{statusMessage}</p>
      </div>
    </div>
  );
};

/* =========================================================================
   9. TIME & SPACE COMPLEXITY VISUALIZER (Big-O Scale)
   ========================================================================= */
const ComplexityVisualizer: React.FC<{ level: SkillLevel }> = ({ level }) => {
  const [n, setN] = useState<number>(64);

  const calculateOps = (nVal: number) => {
    return [
      { name: 'O(1) Constant', ops: 1, color: 'text-emerald-400', barWidth: 3, label: 'Instant (Array Index, Hash Lookup)' },
      { name: 'O(log n) Logarithmic', ops: Math.round(Math.log2(nVal)), color: 'text-teal-400', barWidth: Math.min(Math.log2(nVal) * 4, 100), label: 'Very Fast (Binary Search, BST)' },
      { name: 'O(n) Linear', ops: nVal, color: 'text-amber-400', barWidth: Math.min((nVal / 256) * 100, 100), label: 'Fair (Single Loop, Array Scan)' },
      { name: 'O(n log n) Linearithmic', ops: Math.round(nVal * Math.log2(nVal)), color: 'text-orange-400', barWidth: Math.min(((nVal * Math.log2(nVal)) / 1000) * 100, 100), label: 'Good for Sorting (Merge Sort, Quick Sort)' },
      { name: 'O(n²) Quadratic', ops: nVal * nVal, color: 'text-rose-400', barWidth: 100, label: 'Slow for large N (Nested Loops, Bubble Sort)' },
    ];
  };

  const rows = calculateOps(n);

  return (
    <div className="space-y-5">
      {/* Slider */}
      <div className="p-4 bg-slate-800/70 rounded-xl border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-xs text-slate-300 font-medium">
          Input Size (N): <span className="font-mono text-indigo-400 font-bold text-base">{n} elements</span>
        </div>
        <input
          type="range"
          min="8"
          max="256"
          step="8"
          value={n}
          onChange={(e) => setN(parseInt(e.target.value, 10))}
          className="w-full sm:w-64 accent-indigo-500 cursor-pointer"
        />
      </div>

      {/* Comparison Rows */}
      <div className="p-6 bg-slate-950/60 border border-slate-800 rounded-xl space-y-4">
        {rows.map((row, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className={`font-bold ${row.color}`}>{row.name}</span>
              <span className="text-slate-300">{row.ops.toLocaleString()} operations</span>
            </div>
            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  idx === 0 ? 'bg-emerald-500' :
                  idx === 1 ? 'bg-teal-500' :
                  idx === 2 ? 'bg-amber-500' :
                  idx === 3 ? 'bg-orange-500' : 'bg-rose-500'
                }`}
                style={{ width: `${Math.max(row.barWidth, 4)}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500">{row.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
