namespace Lessons;

public static class BigO
{
    #region find-max
    public static int FindMax(int[] nums)
    {
        int max = nums[0];
        for (int i = 1; i < nums.Length; i++)
            if (nums[i] > max)
                max = nums[i];
        return max;
    }
    #endregion

    #region smallest-gap
    public static int SmallestGap(int[] nums)
    {
        int best = int.MaxValue;
        for (int i = 0; i < nums.Length; i++)
            for (int j = i + 1; j < nums.Length; j++)
                best = Math.Min(best, Math.Abs(nums[i] - nums[j]));
        return best;
    }
    #endregion

    #region rounds
    public static int Rounds(int teams)
    {
        int rounds = 0;
        while (teams > 1)
        {
            // lẻ thì một đội được vào thẳng
            teams = (teams + 1) / 2;
            rounds++;
        }
        return rounds;
    }
    #endregion
}

public static class BigOMistakes
{
    public static int CountMaxWrong(int[] nums)
    {
        #region hidden-loop-wrong
        int count = 0;
        foreach (int x in nums)
            // Max() tự duyệt cả mảng
            if (x == nums.Max())
                count++;
        #endregion
        return count;
    }

    public static int CountMax(int[] nums)
    {
        #region hidden-loop-right
        int max = nums.Max();
        int count = 0;
        foreach (int x in nums)
            if (x == max)
                count++;
        #endregion
        return count;
    }

    public static int CountWalls((int X, int Y)[] enemies, HashSet<(int X, int Y)> walls)
    {
        int blocked = 0;
        #region fixed-inner
        (int X, int Y)[] sides = [(0, 1), (1, 0), (0, -1), (-1, 0)];
        foreach (var enemy in enemies)
            // luôn đúng 4 lần
            foreach (var side in sides)
                if (walls.Contains((enemy.X + side.X, enemy.Y + side.Y)))
                    blocked++;
        #endregion
        return blocked;
    }

    public static int CountSameSpot((int X, int Y)[] enemies)
    {
        int crowded = 0;
        #region growing-inner
        foreach (var enemy in enemies)
            // thêm enemy thì vòng này dài thêm
            foreach (var other in enemies)
                if (enemy == other)
                    crowded++;
        #endregion
        return crowded;
    }

    public static int PairsWrong(int n)
    {
        #region pairs-wrong
        // n = 100.000 thì ra 704.982.704
        int pairs = n * (n - 1) / 2;
        #endregion
        return pairs;
    }

    public static long Pairs(int n)
    {
        #region pairs-right
        // n = 100.000 thì ra 4.999.950.000
        long pairs = (long)n * (n - 1) / 2;
        #endregion
        return pairs;
    }
}
