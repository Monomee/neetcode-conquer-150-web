namespace Lessons;

public static class Palindromes
{
    #region expand
    // nở ra từ một tâm cho trước, trả về độ dài chuỗi đối xứng dài nhất
    // tâm là một ký tự thì l == r, tâm ở giữa hai ký tự thì r == l + 1
    public static int Expand(string s, int l, int r)
    {
        while (l >= 0 && r < s.Length && s[l] == s[r]) //# match
        {
            l--;
            r++; //# grow
        }
        return r - l - 1; // l và r đã đi quá một bước //# done
    }
    #endregion

    #region check
    // cả chuỗi có đối xứng không: đi từ hai đầu vào giữa
    public static bool IsPalindrome(string s, int l, int r)
    {
        while (l < r)
            if (s[l++] != s[r--]) return false;
        return true;
    }
    #endregion
}

public static class PalindromesMistakes
{
    public static int LengthWrong(string s, int l, int r)
    {
        while (l >= 0 && r < s.Length && s[l] == s[r]) (l, r) = (l - 1, r + 1);
        #region length-wrong
        // quên rằng cặp (l, r) cuối cùng KHÔNG khớp
        return r - l + 1;
        #endregion
    }

    public static int LengthRight(string s, int l, int r)
    {
        while (l >= 0 && r < s.Length && s[l] == s[r]) (l, r) = (l - 1, r + 1);
        #region length-right
        // đoạn khớp là từ l + 1 tới r - 1
        return r - l - 1;
        #endregion
    }

    public static int BoundsWrong(string s, int l, int r)
    {
        #region bounds-wrong
        // đọc s[-1] trước khi kịp xét biên
        while (s[l] == s[r] && l >= 0 && r < s.Length)
        {
            l--;
            r++;
        }
        #endregion
        return r - l - 1;
    }

    public static int BoundsRight(string s, int l, int r)
    {
        #region bounds-right
        // biên trước, ký tự sau
        while (l >= 0 && r < s.Length && s[l] == s[r])
        {
            l--;
            r++;
        }
        #endregion
        return r - l - 1;
    }
}
