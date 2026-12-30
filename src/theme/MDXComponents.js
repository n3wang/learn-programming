import MDXComponents from '@theme-original/MDXComponents';
import JournalAnswer from '@site/src/components/JournalAnswer';
import GuidedLab, {LabStep} from '@site/src/components/GuidedLab';
import YouTubeEmbed from '@site/src/components/YouTubeEmbed';
import MultipleChoice from '@site/src/components/MultipleChoice';
import CitationCards from '@site/src/components/CitationCards';
import NumericQuiz from '@site/src/components/NumericQuiz';
import ProblemSet, {Problem, NumericProblemSet, NumericProblem} from '@site/src/components/ProblemSet';
import ExerciseSet, {Exercise} from '@site/src/components/ExerciseSet';
import TranslatableParagraph from '@site/src/components/Translate/TranslatableParagraph';
import BlockArrowScroll from '@site/src/components/BlockArrowScroll';
import LessonFigure from '@site/src/components/LessonFigure';
import CircuitSim from '@site/src/components/CircuitSim';
import Hl from '@site/src/components/Hl';
import PracticeTable from '@site/src/components/PracticeTable';
import {VarMath, VarText, VarKey} from '@site/src/components/lesson/VarMath';
import PageTitle from '@site/src/components/ui/PageTitle';
import {lazyMdxComponent} from '@site/src/components/lazyMdxComponent';
import {lazySimulators} from '@site/src/components/interactive/lazySimulators';

const PistonRunner = lazyMdxComponent(() => import('@site/src/components/PistonRunner'));
const PythonBlocksEditor = lazyMdxComponent(() =>
    import('@site/src/components/PythonBlocksEditor'),
);
const CodeExercise = lazyMdxComponent(() => import('@site/src/components/CodeExercise'));
const SqlExercise = lazyMdxComponent(() => import('@site/src/components/SqlExercise'));
const SqlChapter8Exercise = lazyMdxComponent(() =>
    import('@site/src/components/SqlExercise/ch8/SqlChapter8Exercise'),
);
const CodingCh9Exercise = lazyMdxComponent(() =>
    import('@site/src/components/CodeExercise/ch9/CodingCh9Exercise'),
);
const TradingSimExercise = lazyMdxComponent(() =>
    import('@site/src/components/TradingSimExercise'),
);
const TradingSimLevel = lazyMdxComponent(() =>
    import('@site/src/components/TradingSimExercise/TradingSimLevel'),
);
const YamlEditor = lazyMdxComponent(() => import('@site/src/components/YamlEditor'));
const GraphChallenge = lazyMdxComponent(() => import('@site/src/components/GraphChallenge'));
const OutputChallenge = lazyMdxComponent(() => import('@site/src/components/OutputChallenge'));
const ChartChallenge = lazyMdxComponent(() => import('@site/src/components/ChartChallenge'));
const MatPlotChallenge = lazyMdxComponent(() => import('@site/src/components/MatPlotChallenge'));
const NodeLab = lazyMdxComponent(() => import('@site/src/components/NodeLab'));
const SheetExercise = lazyMdxComponent(() => import('@site/src/components/SheetExercise'));
const StudentReportsPanel = lazyMdxComponent(() =>
  import('@site/src/components/class/StudentReportsPanel'),
);
const GradebookEditor = lazyMdxComponent(() =>
  import('@site/src/components/class/GradebookEditor'),
);
const ParentReportPanel = lazyMdxComponent(() =>
  import('@site/src/components/class/ParentReportPanel'),
);
const AdminSubmissionsPanel = lazyMdxComponent(() =>
  import('@site/src/components/class/AdminSubmissionsPanel'),
);
const AdminNotesPanel = lazyMdxComponent(() =>
  import('@site/src/components/class/AdminNotesPanel'),
);
const AdminRosterEditorPanel = lazyMdxComponent(() =>
  import('@site/src/components/class/AdminRosterEditorPanel'),
);
const FightingGameWorkshop = lazyMdxComponent(() =>
  import('@site/src/components/FightingGameWorkshop'),
);
const CharacterHitboxWorkshop = lazyMdxComponent(() =>
  import('@site/src/components/CharacterHitboxWorkshop'),
);
const MediaLibrary = lazyMdxComponent(() =>
  import('@site/src/components/MediaLibrary'),
);
const StudentWorkGallery = lazyMdxComponent(() =>
  import('@site/src/components/StudentWorkGallery'),
);

export default {
    ...MDXComponents,
    ...lazySimulators,
    PracticeTable,
    PistonRunner,
    PythonBlocksEditor,
    CodeExercise,
    CodingExam: CodeExercise,
    SqlExercise,
    SqlChapter8Exercise,
    CodingCh9Exercise,
    TradingSimExercise,
    TradingSimLevel,
    JournalAnswer,
    GuidedLab,
    LabStep,
    YouTubeEmbed,
    MultipleChoice,
    CitationCards,
    NumericQuiz,
    ProblemSet,
    Problem,
    NumericProblemSet,
    NumericProblem,
    YamlEditor,
    ExerciseSet,
    Exercise,
    GraphChallenge,
    OutputChallenge,
    ChartChallenge,
    MatPlotChallenge,
    NodeLab,
    SheetExercise,
    StudentReportsPanel,
    PageTitle,
    GradebookEditor,
    ParentReportPanel,
    AdminSubmissionsPanel,
    AdminNotesPanel,
    AdminRosterEditorPanel,
    FightingGameWorkshop,
    CharacterHitboxWorkshop,
    MediaLibrary,
    StudentWorkGallery,
    BlockArrowScroll,
    LessonFigure,
    CircuitSim,
    Hl,
    VarMath,
    VarText,
    VarKey,
    p: TranslatableParagraph,
};
